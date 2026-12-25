# Cyber Secure Quest

A cybersecurity learning game. Users create an account, take a 10-question assessment, then work through four rooms of lessons and quizzes to raise their Online Safety Score.

## Built with

- **Frontend:** HTML, CSS, JavaScript (ES modules), Bootstrap 5 and Bootstrap Icons
- **Backend:** Laravel 13 REST API with Sanctum token authentication
- **Database:** MySQL (included with XAMPP)
- **Web server:** Apache (XAMPP)

## Rooms and scoring

| Room | Topic | Difficulty | Maximum points |
|---|---|---|---|
| 1 | Choosing a Good Password | Easy | 8 |
| 2 | Noticing Phishing Emails | Medium | 10 |
| 3 | Noticing Fake Websites | Hard | 12 |
| 4 | General Protection from Hacking | Expert | 15 |

- The assessment result (0–100) is the starting score.
- Passing a room takes **70%** and unlocks the next one.
- Points are the room's maximum multiplied by the quiz percentage, rounded.
- Replaying a completed room adds points only for improvement.
- The total is capped at 100.

The backend checks answers and calculates scores.

## Requirements

- [XAMPP](https://www.apachefriends.org/download.html) with **PHP 8.4.1 or newer**
- [Composer](https://getcomposer.org)
- An internet connection (Bootstrap loads from a CDN)

In `C:\xampp\php\php.ini`, make sure these lines have no `;` in front:

```ini
extension=pdo_mysql
extension=zip
```

## Setup

### 1. Copy the project

Place the project folder at `C:\xampp\htdocs\CyberSecureQuest`.

### 2. Create the database (first time only)

In the XAMPP Control Panel, start **Apache** and **MySQL**. Open <http://localhost/phpmyadmin> and create a database named `cyber_secure_quest`.

### 3. Set up the backend (first time only)

In PowerShell:

```powershell
cd C:\xampp\htdocs\CyberSecureQuest\backend
composer install
copy .env.example .env
C:\xampp\php\php.exe artisan key:generate
```

If you already have a `.env` file, don't overwrite it. Set these values in `backend/.env` (remove any `#` in front of them):

```ini
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=cyber_secure_quest
DB_USERNAME=root
DB_PASSWORD=
```

These are the XAMPP defaults. Change them if your MySQL setup is different. Then create and fill the tables:

```powershell
C:\xampp\php\php.exe artisan migrate --seed
```

### 4. Configure Apache

Add this to the bottom of `C:\xampp\apache\conf\extra\httpd-vhosts.conf`:

```apache
# Block web access to backend files such as .env
<Directory "C:/xampp/htdocs/CyberSecureQuest/backend">
    Require all denied
</Directory>

# Serve the API on port 8000
Listen 127.0.0.1:8000
<VirtualHost 127.0.0.1:8000>
    DocumentRoot "C:/xampp/htdocs/CyberSecureQuest/backend/public"
    <Directory "C:/xampp/htdocs/CyberSecureQuest/backend/public">
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

### 5. Run

1. Make sure `php artisan serve` is not running, since it uses the same port.
2. Open the XAMPP Control Panel and click **Start** next to Apache and MySQL. Restart Apache if it was already running before you changed its settings.
3. Open <http://localhost/CyberSecureQuest/>.

Passwords must be at least 8 characters.

## Viewing the database

With MySQL running, open <http://localhost/phpmyadmin> and select the `cyber_secure_quest` database.

| Table | Contents |
|---|---|
| `users` | Accounts (passwords are stored as hashes) |
| `user_progress` | Assessment score (empty `room_id`) and room progress |
| `quiz_attempts` | Submitted quizzes |

## API

Base URL: `http://127.0.0.1:8000/api` (set in `js/api.js`)

| Method | Endpoint | Login required |
|---|---|---|
| POST | `/register` | No |
| POST | `/login` | No |
| GET | `/rooms` | No |
| GET | `/rooms/{id}` | No |
| POST | `/logout` | Yes |
| GET | `/user` | Yes |
| GET | `/progress` | Yes |
| GET | `/quizzes/onboarding` | Yes |
| POST | `/scores` | Yes |
| POST | `/rooms/{id}/attempts` | Yes |

## Project structure

```text
CyberSecureQuest/
├── index.html         Login and sign-up
├── onboarding.html    Initial assessment
├── dashboard.html     Room hub
├── room.html          Lessons and quiz
├── css/
├── js/
└── backend/           Laravel API
    ├── app/           Controllers and models
    ├── database/      Migrations and seeders
    ├── public/        Apache document root for the API
    └── routes/api.php
```

## Troubleshooting

| Problem | What to check |
|---|---|
| `could not find driver` | Enable `pdo_mysql` in `php.ini`, then restart Apache. |
| `Failed to fetch` | Apache is running and port 8000 is configured. |
| `Connection refused` | Start MySQL and check `DB_PORT` in `.env`. |
| `Unknown database` | Create the database and check `DB_DATABASE` in `.env`. |
| `Base table or view not found` | Run `C:\xampp\php\php.exe artisan migrate` in `backend`. |
| Apache won't start | Another program, such as `php artisan serve`, may be using the port. |
| Old styles or scripts appear | Press **Ctrl+F5**. |
