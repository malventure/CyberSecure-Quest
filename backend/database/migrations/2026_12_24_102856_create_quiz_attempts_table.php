
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quiz_attempts', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')
                  ->constrained('users')
                  ->cascadeOnDelete();

            $table->foreignId('room_id')
                  ->nullable()
                  ->constrained('rooms')
                  ->cascadeOnDelete();

            $table->enum('quiz_type', ['onboarding', 'room']);

            $table->unsignedTinyInteger('score')->default(0);

            $table->unsignedTinyInteger('total_questions')->default(0);

            $table->boolean('passed')->default(false);

            $table->json('answers')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_attempts');
    }
};

