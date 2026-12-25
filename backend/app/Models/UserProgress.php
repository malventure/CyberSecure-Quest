<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserProgress extends Model
{
    protected $fillable = [
        'user_id',
        'room_id',
        'online_safety_score',
        'onboarding_complete',
        'completed',
        'best_percent',
        'score_awarded',
    ];

    protected $casts = [
        'completed' => 'boolean',
        'onboarding_complete' => 'boolean',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }
}



