
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\RoomController;
use App\Http\Controllers\Api\ScoreController;
use App\Http\Controllers\Api\QuizController;
use App\Http\Controllers\Api\ProgressController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/rooms', [RoomController::class, 'index']);
Route::get('/rooms/{id}', [RoomController::class, 'show']);

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/user', [AuthController::class, 'user']);

    Route::get('/quizzes/onboarding', [QuizController::class, 'onboarding']);

    Route::get('/progress', [ProgressController::class, 'index']);

    // Submit onboarding quiz
    Route::post('/scores', [ScoreController::class, 'submitOnboarding']);

    // Submit room quiz
    Route::post('/rooms/{id}/attempts', [ScoreController::class, 'submitRoomAttempt']);

});


