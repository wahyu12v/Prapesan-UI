<?php

/**
 * Router untuk `php artisan serve` (hanya server lokal). Sama dengan bawaan Laravel, ditambah aturan cache:
 * tanpa ini CSS, JS, font, dan gambar diunduh ulang setiap pindah halaman.
 */
$publicPath = getcwd();
$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '');
$cached = ['/build/assets/' => 'public, max-age=31536000, immutable', '/assets/' => 'public, max-age=3600'];
$types = ['css' => 'text/css', 'js' => 'text/javascript', 'woff2' => 'font/woff2', 'webp' => 'image/webp', 'svg' => 'image/svg+xml', 'png' => 'image/png'];

foreach ($cached as $prefix => $rule) {
    $file = realpath($publicPath.$uri);
    $type = $types[strtolower(pathinfo($uri, PATHINFO_EXTENSION))] ?? null;

    if ($type && $file && str_starts_with($uri, $prefix) && str_starts_with($file, realpath($publicPath).DIRECTORY_SEPARATOR) && is_file($file)) {
        header("Content-Type: {$type}");
        header("Cache-Control: {$rule}");
        header('Content-Length: '.filesize($file));
        readfile($file);

        return true;
    }
}

if ($uri !== '/' && file_exists($publicPath.$uri)) {
    return false;
}

file_put_contents('php://stdout', sprintf("[%s] %s:%s [%s] URI: %s\n", date('D M j H:i:s Y'), $_SERVER['REMOTE_ADDR'], $_SERVER['REMOTE_PORT'], $_SERVER['REQUEST_METHOD'], $uri));

require_once $publicPath.'/index.php';
