<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Room;

class RoomController extends Controller
{
    public function index()
    {
        $rooms = Room::where('is_active', true)
            ->orderBy('room_number')
            ->get();

        return response()->json([
            'rooms' => $rooms
        ]);
    }

    public function show($id)
    {
        $room = Room::where('is_active', true)
            ->with([
                'lessons' => function ($query) {
                    $query->orderBy('sort_order');
                },
                'questions' => function ($query) {
    $query->select(
        'id',
        'room_id',
        'quiz_type',
        'question',
        'sort_order'
    )
    ->where('quiz_type', 'room')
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
    ]);
}
            ])
            ->findOrFail($id);

        return response()->json([
            'room' => $room
        ]);
    }
}


