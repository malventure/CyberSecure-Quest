<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Room;
use App\Models\UserProgress;
use Illuminate\Http\Request;

class ProgressController extends Controller
{
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $progressRecords = UserProgress::where('user_id', $userId)
            ->get()
            ->keyBy('room_id');

        $onboarding = $progressRecords->get(null);

        $rooms = Room::where('is_active', true)
            ->orderBy('room_number')
            ->get()
            ->map(function ($room) use ($progressRecords, $onboarding) {
                $progress = $progressRecords->get($room->id);

                return [
                    'id' => $room->id,
                    'room_number' => $room->room_number,
                    'title' => $room->title,
                    'completed' => (bool) ($progress?->completed ?? false),
                    'best_percent' => $progress?->best_percent ?? 0,
                    'score_awarded' => $progress?->score_awarded ?? 0,
                ];
            });

            $totalScore = (int) ($onboarding?->online_safety_score ?? 0)
    + (int) $progressRecords
        ->whereNotNull('room_id')
        ->sum('score_awarded');

        return response()->json([
            'onboarding_complete' =>
                (bool) ($onboarding?->onboarding_complete ?? false),
            'total_score' => $totalScore,

            'online_safety_score' => $totalScore,
            'rooms' => $rooms,
        ]);
    }
}
