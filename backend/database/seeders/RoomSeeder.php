<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Room;

class RoomSeeder extends Seeder
{
    public function run(): void
    {
        $rooms = [
            [
                'room_number' => 1,
                'title' => 'Choosing a Good Password',
                'difficulty' => 'Easy',
                'description' => 'Build strong credentials and protect every account.',
                'icon' => 'key-fill',
                'intro' => 'Passwords are the keys to your digital identity. Make them difficult to guess, unique to each service, and harder to steal.',
                'is_active' => true,
            ],
            [
                'room_number' => 2,
                'title' => 'Noticing Phishing Emails',
                'difficulty' => 'Medium',
                'description' => 'Spot deceptive messages before they steal information.',
                'icon' => 'envelope-exclamation-fill',
                'intro' => 'Phishing messages impersonate trusted people or organizations to make you reveal information, send money, or open harmful content.',
                'is_active' => true,
            ],
            [
                'room_number' => 3,
                'title' => 'Noticing Fake Websites',
                'difficulty' => 'Hard',
                'description' => 'Inspect URLs and identify impersonation websites.',
                'icon' => 'globe2',
                'intro' => 'A polished page can still be fraudulent. Learn to inspect the address, understand HTTPS, and recognize lookalike domains.',
                'is_active' => true,
            ],
            [
                'room_number' => 4,
                'title' => 'General Protection from Hacking',
                'difficulty' => 'Expert',
                'description' => 'Layer defenses across devices, networks, and accounts.',
                'icon' => 'shield-lock-fill',
                'intro' => 'Good security is a collection of habits. Layer defenses so one mistake does not become a complete compromise.',
                'is_active' => true,
            ],
        ];

        foreach ($rooms as $room) {
            Room::updateOrCreate(
                ['room_number' => $room['room_number']],
                $room
            );
        }
    }
}

