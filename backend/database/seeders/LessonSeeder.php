<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Room;
use App\Models\Lesson;

class LessonSeeder extends Seeder
{
    public function run(): void
    {
        $lessons = [
            1 => [
                [
                    'title' => 'Length beats clever substitutions',
                    'body' => 'Prefer long passphrases made from several unrelated words. Length increases the number of possible combinations; replacing a with @ is not a reliable strategy on its own.',
                ],
                [
                    'title' => 'Never reuse passwords',
                    'body' => 'A breach at one website can become a break-in everywhere else if you reuse credentials. Give every account a unique password.',
                ],
                [
                    'title' => 'Use a password manager',
                    'body' => 'A reputable password manager can generate and store unique passwords so you do not have to memorize each one. Protect the vault with a strong master passphrase.',
                ],
                [
                    'title' => 'Add another factor',
                    'body' => 'Enable multi-factor authentication (MFA), preferably with an authenticator app or security key where available. It adds protection if a password is exposed.',
                ],
            ],

            2 => [
                [
                    'title' => 'Pause when a message creates urgency',
                    'body' => 'Threats, prizes, payment demands, and countdowns are designed to rush you. Stop and verify using a separate trusted channel.',
                ],
                [
                    'title' => 'Inspect the sender',
                    'body' => 'Look beyond the display name. Check the complete email address and domain for subtle misspellings or unexpected reply-to addresses.',
                ],
                [
                    'title' => 'Preview links before opening',
                    'body' => 'On desktop, hover to inspect the destination. On mobile, preview links only when safe. If unsure, navigate to the official site yourself.',
                ],
                [
                    'title' => 'Treat attachments with care',
                    'body' => 'Unexpected invoices, documents, archives, and executable files can be malicious. Confirm the sender and expected context before opening.',
                ],
            ],

            3 => [
                [
                    'title' => 'Read the registered domain',
                    'body' => 'Read from the right side of the hostname. In account.example.com, example.com is the registered domain. In example.com.attacker.test, the registered domain is attacker.test.',
                ],
                [
                    'title' => 'HTTPS is not a trust badge',
                    'body' => 'HTTPS encrypts the connection between your browser and the site. Phishing websites can also use HTTPS, so still verify the domain and the reason you are there.',
                ],
                [
                    'title' => 'Watch for lookalikes',
                    'body' => 'Attackers may use misspellings, extra words, unusual characters, or similar-looking letters. Compare the domain with a known official address.',
                ],
                [
                    'title' => 'Browser warnings matter',
                    'body' => 'Do not bypass certificate, malware, or deceptive-site warnings just to reach a page. Leave and verify through a trusted source.',
                ],
            ],

            4 => [
                [
                    'title' => 'Patch your software',
                    'body' => 'Enable automatic updates where practical and install security fixes promptly. Update operating systems, browsers, apps, routers, and firmware.',
                ],
                [
                    'title' => 'Use layered protection',
                    'body' => 'Keep built-in security tools enabled, use a firewall, and install software only from trusted sources. No single tool catches every threat.',
                ],
                [
                    'title' => 'Be careful on public networks',
                    'body' => 'Avoid sensitive activity on unknown networks. Verify the network name, use HTTPS, and consider a trusted VPN when appropriate.',
                ],
                [
                    'title' => 'Defend against social engineering',
                    'body' => 'Verify unusual requests for money, credentials, or access—even when they appear to come from a manager, friend, or support agent.',
                ],
                [
                    'title' => 'Back up and monitor',
                    'body' => 'Keep regular backups with at least one copy isolated from your everyday device. Review account sign-ins and security alerts for unfamiliar activity.',
                ],
            ],
        ];

        foreach ($lessons as $roomNumber => $roomLessons) {
            $room = Room::where('room_number', $roomNumber)->firstOrFail();

            foreach ($roomLessons as $index => $lesson) {
                Lesson::updateOrCreate(
                    [
                        'room_id' => $room->id,
                        'sort_order' => $index + 1,
                    ],
                    [
                        'title' => $lesson['title'],
                        'body' => $lesson['body'],
                    ]
                );
            }
        }
    }
}

