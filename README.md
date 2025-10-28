# Twig + PHP (templates) — TicketApp

This folder contains Twig templates and a minimal PHP bootstrap that serves static templates.
Client-side JS implements authentication (localStorage key `ticketapp_session`) and ticket storage.

## Setup
1. Install dependencies (optional): this example does not require composer to run basic templates,
   but to use Twig server-side rendering you can run:
   ```bash
   composer require twig/twig
   ```
2. Start the PHP built-in server:
   ```bash
   php -S localhost:8000 -t public
   ```
3. Open http://localhost:8000

## Notes
- The PHP file `public/index.php` will render templates. For a pure static preview you can open `public/static.html`.
- Example credentials:
  - Email: test@example.com
  - Password: password123
