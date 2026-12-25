<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Question;

class QuizController extends Controller
{
    // GET /api/quizzes/onboarding
    public function onboarding()
    {
        $questions = Question::where('quiz_type', 'onboarding')
            ->orderBy('sort_order')
            ->with([
                'answerOptions' => function ($query) {
                    $query->select(
                        'id',
                        'question_id',
                        'option_text',
                        'sort_order'
                    )->orderBy('sort_order');
                }
            ])
            ->get([
                'id',
                'question',
                'sort_order',
            ]);

        return response()->json([
            'questions' => $questions
        ]);
    }
}

