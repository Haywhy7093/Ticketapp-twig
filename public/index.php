<?php
// Minimal router that uses Twig if available. If Twig isn't installed via Composer, it will fall back to simple includes.
// To enable full Twig rendering, run: composer require twig/twig
$useTwig = false;
if (file_exists(__DIR__ . '/../vendor/autoload.php')) {
    require_once __DIR__ . '/../vendor/autoload.php';
    $loader = new \Twig\Loader\FilesystemLoader(__DIR__ . '/../templates');
    $twig = new \Twig\Environment($loader);
    $useTwig = true;
}

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

$routes = [
    '/' => 'home.twig',
    '/auth/login' => 'auth-login.twig',
    '/auth/signup' => 'auth-signup.twig',
    '/dashboard' => 'dashboard.twig',
    '/tickets' => 'tickets.twig',
];

if (array_key_exists($uri, $routes)) {
    $template = $routes[$uri];
    if ($useTwig) {
        echo $twig->render($template);
    } else {
        // Basic fallback: include the template file contents (not processed by Twig), so views still render.
        $content = file_get_contents(__DIR__ . '/../templates/' . $template);
        echo $content;
    }
    exit;
}

// 404 fallback
http_response_code(404);
if ($useTwig) {
    echo $twig->render('home.twig', ['message' => 'Page not found']);
} else {
    echo file_get_contents(__DIR__ . '/../templates/home.twig');
}

