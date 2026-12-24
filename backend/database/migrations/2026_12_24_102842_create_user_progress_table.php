
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_progress', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')
                  ->constrained('users')
                  ->cascadeOnDelete();

            $table->foreignId('room_id')
                  ->nullable()
                  ->constrained('rooms')
                  ->cascadeOnDelete();

            $table->unsignedTinyInteger('online_safety_score')->default(0);

            $table->boolean('onboarding_complete')->default(false);

            $table->boolean('completed')->default(false);

            $table->unsignedTinyInteger('best_percent')->default(0);

            $table->unsignedTinyInteger('score_awarded')->default(0);

            $table->timestamps();

            $table->unique(['user_id', 'room_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_progress');
    }
};


