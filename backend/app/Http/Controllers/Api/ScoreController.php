<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Question;
use App\Models\Room;
use App\Models\UserProgress;
use App\Models\QuizAttempt;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ScoreController extends Controller
{
    // POST /api/scores
    public function submitOnboarding(Request $request)
    {
        $validated = $request->validate([
            'answers' => 'required|array',
            'answers.*.question_id' => 'required|integer|distinct|exists:questions,id',
            'answers.*.answer_option_id' => 'required|integer|exists:answer_options,id',
        ]);

        return DB::transaction(function () use ($request, $validated) {
            $questions = Question::where('quiz_type', 'onboarding')
                ->with('answerOptions')
                ->orderBy('sort_order')
                ->get();

            if ($questions->isEmpty() ||
                count($validated['answers']) !== $questions->count()) {
                throw ValidationException::withMessages([
                    'answers' => ['All onboarding questions must be answered.'],
                ]);
            }

            $submitted = collect($validated['answers'])->keyBy('question_id');

            $correct = 0;
            $checkedAnswers = [];

            foreach ($questions as $question) {
                $answer = $submitted->get($question->id);

                if (!$answer) {
                    throw ValidationException::withMessages([
                        'answers' => ['Invalid question submission.'],
                    ]);
                }

                $option = $question->answerOptions
                    ->firstWhere('id', $answer['answer_option_id']);

                if (!$option) {
                    throw ValidationException::withMessages([
                        'answers' => ['The selected option does not belong to this question.'],
                    ]);
                }

                $isCorrect = $option->is_correct;

                if ($isCorrect) {
                    $correct++;
                }

                $checkedAnswers[] = [
                    'question_id' => $question->id,
                    'answer_option_id' => $option->id,
                    'is_correct' => $isCorrect,
                ];
            }

            $total = $questions->count();
            $percent = (int) round(($correct / $total) * 100);

            UserProgress::updateOrCreate(
                [
                    'user_id' => $request->user()->id,
                    'room_id' => null,
                ],
                [
                    'online_safety_score' => $percent,
                    'onboarding_complete' => true,
                ]
            );

            QuizAttempt::create([
                'user_id' => $request->user()->id,
                'room_id' => null,
                'quiz_type' => 'onboarding',
                'score' => $correct,
                'total_questions' => $total,
                'passed' => true,
                'answers' => $checkedAnswers,
            ]);

            return response()->json([
                'message' => 'Onboarding completed successfully',
                'score' => $percent,
                'correct' => $correct,
                'total_questions' => $total,
            ], 201);
        });
    }

    // POST /api/rooms/{id}/attempts
    public function submitRoomAttempt(Request $request, $id)
    {
        $validated = $request->validate([
            'answers' => 'required|array',
            'answers.*.question_id' => 'required|integer|distinct|exists:questions,id',
            'answers.*.answer_option_id' => 'required|integer|exists:answer_options,id',
        ]);

        return DB::transaction(function () use ($request, $validated, $id) {
            $room = Room::findOrFail($id);
            $user = $request->user();

            $onboarding = UserProgress::where('user_id', $user->id)
                ->whereNull('room_id')
                ->first();

            if (!$onboarding || !$onboarding->onboarding_complete) {
                abort(403, 'Complete onboarding before entering rooms.');
            }

            if ($room->room_number > 1) {
                $previousRoom = Room::where(
                    'room_number',
                    $room->room_number - 1
                )->firstOrFail();

                $previousProgress = UserProgress::where('user_id', $user->id)
                    ->where('room_id', $previousRoom->id)
                    ->first();

                if (!$previousProgress || !$previousProgress->completed) {
                    abort(403, 'Complete the previous room first.');
                }
            }

            $questions = Question::where('room_id', $room->id)
                ->where('quiz_type', 'room')
                ->with('answerOptions')
                ->orderBy('sort_order')
                ->get();

            if ($questions->isEmpty() ||
                count($validated['answers']) !== $questions->count()) {
                throw ValidationException::withMessages([
                    'answers' => ['All room questions must be answered.'],
                ]);
            }

            $submitted = collect($validated['answers'])->keyBy('question_id');

            $correct = 0;
            $checkedAnswers = [];

            foreach ($questions as $question) {
                $answer = $submitted->get($question->id);

                if (!$answer) {
                    throw ValidationException::withMessages([
                        'answers' => ['Invalid question submission.'],
                    ]);
                }

                $option = $question->answerOptions
                    ->firstWhere('id', $answer['answer_option_id']);

                if (!$option) {
                    throw ValidationException::withMessages([
                        'answers' => ['The selected option does not belong to this question.'],
                    ]);
                }

                $isCorrect = $option->is_correct;

                if ($isCorrect) {
                    $correct++;
                }

                $checkedAnswers[] = [
                    'question_id' => $question->id,
                    'answer_option_id' => $option->id,
                    'is_correct' => $isCorrect,
                ];
            }

            $total = $questions->count();
            $percent = (int) round(($correct / $total) * 100);
            $passed = $percent >= 70;

            $progress = UserProgress::firstOrNew([
                'user_id' => $user->id,
                'room_id' => $room->id,
            ]);

            $previousBest = $progress->best_percent ?? 0;
            $wasCompleted = $progress->completed ?? false;

            $weights = [
                1 => 8,
                2 => 10,
                3 => 12,
                4 => 15,
            ];

            $weight = $weights[$room->room_number] ?? 0;

            if (!$passed) {
                $gain = 0;
            } elseif (!$wasCompleted) {
                $gain = (int) round($weight * $percent / 100);
            } else {
                $improvement = max(0, $percent - $previousBest);
                $gain = (int) round($weight * $improvement / 100);
            }

            $onboardingScore = (int) $onboarding->online_safety_score;

            $otherRoomPoints = UserProgress::where('user_id', $user->id)
                ->whereNotNull('room_id')
                ->sum('score_awarded');

            $currentScore = $onboardingScore + $otherRoomPoints;

            $applied = min($gain, max(0, 100 - $currentScore));

            $progress->best_percent = max($previousBest, $percent);
            $progress->completed = $wasCompleted || $passed;
            $progress->score_awarded = ($progress->score_awarded ?? 0) + $applied;
            $progress->save();

            QuizAttempt::create([
                'user_id' => $user->id,
                'room_id' => $room->id,
                'quiz_type' => 'room',
                'score' => $correct,
                'total_questions' => $total,
                'passed' => $passed,
                'answers' => $checkedAnswers,
            ]);

            return response()->json([
                'message' => $passed ? 'Room completed successfully' : 'Keep practicing',
                'correct' => $correct,
                'total_questions' => $total,
                'percent' => $percent,
                'passed' => $passed,
                'scoreIncrease' => $applied,
                'newScore' => $currentScore + $applied,
                'completed' => $progress->completed,
            ]);
        });
    }
}
