<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Room;
use App\Models\Question;
use App\Models\AnswerOption;

class QuestionSeeder extends Seeder
{
    public function run(): void
    {
        $groups = [
            [
                'type' => 'onboarding',
                'room_number' => null,
                'questions' => [
                    [
                        'question' => 'Which password is generally the strongest?',
                        'options' => ['Summer2026!', 'P@ssw0rd123', 'A long, unique passphrase', "Your pet's name plus birth year"],
                        'correct' => 2,
                        'explanation' => 'Long, unique passphrases are harder to guess and reuse less often.',
                    ],
                    [
                        'question' => 'What should you do if two accounts support the same password?',
                        'options' => ['Reuse it for convenience', 'Use a unique password for each', 'Change only one character', 'Write it in a public note'],
                        'correct' => 1,
                        'explanation' => 'A breach on one service should not expose your other accounts.',
                    ],
                    [
                        'question' => 'An email says your account closes in 10 minutes unless you sign in. What is best?',
                        'options' => ['Click its button quickly', 'Reply with your password', 'Visit the official site directly', 'Forward it to everyone'],
                        'correct' => 2,
                        'explanation' => 'Urgency is a common pressure tactic. Verify through a trusted channel.',
                    ],
                    [
                        'question' => 'What does multi-factor authentication add?',
                        'options' => ['A second proof of identity', 'A longer username', 'A faster internet connection', 'An antivirus scan'],
                        'correct' => 0,
                        'explanation' => 'MFA adds another verification factor beyond a password.',
                    ],
                    [
                        'question' => 'You find an unexpected attachment from an unknown sender. You should:',
                        'options' => ['Open it to identify it', 'Download it on your phone', 'Verify the sender and context first', 'Disable your antivirus'],
                        'correct' => 2,
                        'explanation' => 'Unexpected attachments can deliver malware.',
                    ],
                    [
                        'question' => 'When should you install security updates?',
                        'options' => ['Only when a device is slow', 'Promptly, from trusted update tools', 'Never during the semester', 'Only after a warning appears'],
                        'correct' => 1,
                        'explanation' => 'Updates often fix vulnerabilities attackers can exploit.',
                    ],
                    [
                        'question' => 'Which Wi-Fi choice is safest for sensitive activity?',
                        'options' => ['Any network with a familiar name', 'An open public hotspot', 'A trusted network; avoid sensitive tasks on unknown Wi-Fi', 'A network with the strongest signal'],
                        'correct' => 2,
                        'explanation' => 'Unknown public networks can expose traffic or enable impersonation.',
                    ],
                    [
                        'question' => 'Where should you keep recovery codes?',
                        'options' => ['In a public shared folder', 'Alongside the password in a chat', 'In a secure, separate place', 'On a social profile'],
                        'correct' => 2,
                        'explanation' => 'Store recovery codes securely and separately from the account password.',
                    ],
                    [
                        'question' => 'A website shows HTTPS. This means:',
                        'options' => ['The business is definitely legitimate', 'The connection is encrypted, not that the site is trustworthy', 'The site has no malware', 'The URL cannot be spoofed'],
                        'correct' => 1,
                        'explanation' => 'HTTPS protects data in transit but does not prove a site is trustworthy.',
                    ],
                    [
                        'question' => 'What is a good backup habit?',
                        'options' => ['Keep one copy on the same device', 'Back up regularly and test recovery', 'Back up only after data loss', 'Share your backup password'],
                        'correct' => 1,
                        'explanation' => 'Regular, recoverable backups reduce the impact of loss or ransomware.',
                    ],
                ],
            ],

            [
                'type' => 'room',
                'room_number' => 1,
                'questions' => [
                    [
                        'question' => 'What is the best general password strategy?',
                        'options' => ['Short and complex', 'Long, unique passphrases', 'One password for all accounts', 'A password based on your name'],
                        'correct' => 1,
                        'explanation' => 'Use long, unique credentials for each account.',
                    ],
                    [
                        'question' => 'Why is password reuse risky?',
                        'options' => ['It slows login', 'One breach can expose other accounts', 'It makes passwords too long', 'It blocks MFA'],
                        'correct' => 1,
                        'explanation' => 'Credential stuffing uses leaked passwords against other services.',
                    ],
                    [
                        'question' => 'What is a password manager useful for?',
                        'options' => ['Sharing passwords publicly', 'Generating and securely storing unique passwords', 'Disabling account recovery', 'Removing the need for updates'],
                        'correct' => 1,
                        'explanation' => 'Managers help create and keep unique credentials.',
                    ],
                    [
                        'question' => 'What does MFA do?',
                        'options' => ['Adds another identity verification factor', 'Makes the password visible', 'Encrypts your hard drive automatically', 'Blocks all phishing'],
                        'correct' => 0,
                        'explanation' => 'MFA adds a second or additional proof of identity.',
                    ],
                    [
                        'question' => 'Where should recovery codes be stored?',
                        'options' => ['Public cloud link', 'Secure location separate from your password', 'In a social media bio', 'Sent to a stranger'],
                        'correct' => 1,
                        'explanation' => 'Keep recovery material private and recoverable.',
                    ],
                ],
            ],

            [
                'type' => 'room',
                'room_number' => 2,
                'questions' => [
                    [
                        'question' => "A message says 'Act now or your account is deleted.' This is:",
                        'options' => ['Proof of legitimacy', 'A possible urgency red flag', 'A security certificate', 'A password manager alert'],
                        'correct' => 1,
                        'explanation' => 'Urgency pressures people into acting without checking.',
                    ],
                    [
                        'question' => 'What should you inspect in a sender address?',
                        'options' => ['Only the display name', 'The full address and domain', "The sender's profile photo", 'The font'],
                        'correct' => 1,
                        'explanation' => 'Display names can be easily spoofed.',
                    ],
                    [
                        'question' => 'A link label says your bank, but the preview shows an unrelated domain. You should:',
                        'options' => ['Click to test it', 'Enter your details anyway', 'Avoid it and visit the bank through a trusted route', 'Forward it to your contacts'],
                        'correct' => 2,
                        'explanation' => 'The actual destination matters more than the visible label.',
                    ],
                    [
                        'question' => 'An unexpected attachment arrives from a colleague. Best first step?',
                        'options' => ['Open immediately', 'Verify with the colleague through another channel', 'Disable protections', 'Upload it to social media'],
                        'correct' => 1,
                        'explanation' => 'Compromised accounts can send convincing messages.',
                    ],
                    [
                        'question' => 'Which combination is most suspicious?',
                        'options' => ['Expected receipt from a known store', 'Urgent request, odd sender domain, and credential link', 'Routine calendar invite you expected', 'Password manager notification opened from the app'],
                        'correct' => 1,
                        'explanation' => 'Multiple independent red flags increase concern.',
                    ],
                    [
                        'question' => 'What should you do with a suspected phishing email?',
                        'options' => ['Reply with your concern and password', "Use your organization's report-phishing process or delete it", 'Click unsubscribe', 'Download all attachments'],
                        'correct' => 1,
                        'explanation' => 'Report through the approved channel and avoid interacting with links or files.',
                    ],
                ],
            ],

            [
                'type' => 'room',
                'room_number' => 3,
                'questions' => [
                    [
                        'question' => 'In login.example.com, which is the registered domain?',
                        'options' => ['login', 'example.com', 'com.login', 'login.example'],
                        'correct' => 1,
                        'explanation' => 'The registered domain is example.com.',
                    ],
                    [
                        'question' => 'What does HTTPS prove?',
                        'options' => ['The company is genuine', 'The connection is encrypted', 'The page is malware-free', 'The domain is official'],
                        'correct' => 1,
                        'explanation' => 'HTTPS does not guarantee legitimacy.',
                    ],
                    [
                        'question' => 'Which URL is most suspicious for an example.com login?',
                        'options' => ['https://accounts.example.com', 'https://example.com/login', 'https://example.com.attacker.test/login', 'https://www.example.com'],
                        'correct' => 2,
                        'explanation' => 'The registered domain is attacker.test, not example.com.',
                    ],
                    [
                        'question' => 'A browser warns that a site may be deceptive. You should:',
                        'options' => ['Ignore it', 'Enter fake details first', 'Leave and verify the address independently', 'Disable browser security'],
                        'correct' => 2,
                        'explanation' => 'Do not bypass browser safety warnings.',
                    ],
                    [
                        'question' => 'What is a subdomain?',
                        'options' => ['A separate top-level domain', 'A label before the registered domain, such as shop in shop.example.com', 'A password hash', 'The page title'],
                        'correct' => 1,
                        'explanation' => 'Subdomains appear to the left of the registered domain.',
                    ],
                    [
                        'question' => 'Why can a padlock icon be misleading?',
                        'options' => ['It means the page is offline', 'Fraudulent sites can use encrypted HTTPS connections too', 'It proves the site is government-owned', 'It means the URL cannot change'],
                        'correct' => 1,
                        'explanation' => 'Encryption is not a reputation or identity guarantee.',
                    ],
                    [
                        'question' => 'What is a safe way to reach a service?',
                        'options' => ['Use a link in an unexpected message', 'Search random sponsored results', 'Use a saved bookmark or type the known address', 'Follow a shortened URL'],
                        'correct' => 2,
                        'explanation' => 'Use a known, trusted route to the service.',
                    ],
                ],
            ],

            [
                'type' => 'room',
                'room_number' => 4,
                'questions' => [
                    [
                        'question' => 'Why install security updates promptly?',
                        'options' => ['They change the desktop theme', 'They often fix exploitable vulnerabilities', 'They remove all spam', 'They make passwords unnecessary'],
                        'correct' => 1,
                        'explanation' => 'Patches close known security gaps.',
                    ],
                    [
                        'question' => 'What is the role of a firewall?',
                        'options' => ['Filter network traffic based on rules', 'Guarantee a device cannot be hacked', 'Replace backups', 'Store passwords'],
                        'correct' => 0,
                        'explanation' => 'Firewalls control permitted network connections.',
                    ],
                    [
                        'question' => 'You receive an unexpected MFA approval prompt. What should you do?',
                        'options' => ['Approve it to stop the alert', 'Deny it and investigate the sign-in', 'Share the code with support', 'Turn off MFA'],
                        'correct' => 1,
                        'explanation' => 'Unexpected prompts may indicate someone knows your password.',
                    ],
                    [
                        'question' => 'Which backup approach is stronger?',
                        'options' => ['One copy always connected to the computer', 'Regular backups with an isolated/offline copy', 'Only syncing the desktop folder', 'No testing of recovery'],
                        'correct' => 1,
                        'explanation' => 'An isolated copy can help protect against ransomware.',
                    ],
                    [
                        'question' => 'A caller claims to be IT and asks for your password. You should:',
                        'options' => ['Provide it if they sound confident', 'Verify through official support and never share your password', 'Send it by text', 'Ask for their personal email'],
                        'correct' => 1,
                        'explanation' => 'Legitimate support should not need your password.',
                    ],
                    [
                        'question' => 'What is a safer public Wi-Fi habit?',
                        'options' => ['Trust any network with a familiar name', 'Avoid sensitive tasks on unknown networks and verify the hotspot', 'Disable HTTPS', 'Turn off device updates'],
                        'correct' => 1,
                        'explanation' => 'Impostor hotspots can capture or manipulate traffic.',
                    ],
                    [
                        'question' => 'What should you do after noticing an unfamiliar account sign-in?',
                        'options' => ['Ignore it if no files changed', 'Use the official account security page, secure the account, and review sessions', 'Reply to the alert email with credentials', 'Delete all security notifications'],
                        'correct' => 1,
                        'explanation' => 'Investigate through the official service and revoke unknown sessions.',
                    ],
                ],
            ],
        ];

        foreach ($groups as $group) {
            $roomId = null;

            if ($group['room_number'] !== null) {
                $room = Room::where(
                    'room_number',
                    $group['room_number']
                )->firstOrFail();

                $roomId = $room->id;
            }

            foreach ($group['questions'] as $index => $item) {
                $question = Question::updateOrCreate(
                    [
                        'quiz_type' => $group['type'],
                        'room_id' => $roomId,
                        'sort_order' => $index + 1,
                    ],
                    [
                        'question' => $item['question'],
                        'explanation' => $item['explanation'],
                    ]
                );

                foreach ($item['options'] as $optionIndex => $optionText) {
                    AnswerOption::updateOrCreate(
                        [
                            'question_id' => $question->id,
                            'sort_order' => $optionIndex + 1,
                        ],
                        [
                            'option_text' => $optionText,
                            'is_correct' => $optionIndex === $item['correct'],
                        ]
                    );
                }
            }
        }
    }
}

