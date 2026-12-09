<?php
// Notification WhatsApp (API Cloud Meta) pour chaque demande de devis.
// Les secrets sont lus dans ../whatsapp-config.php, HORS du dossier public.
header('Content-Type: application/json; charset=utf-8');

function out(int $code, array $data): void {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false]);

$config = require __DIR__ . '/../whatsapp-config.php';

// Même origine uniquement
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin && !in_array($origin, $config['allowed_origins'], true)) out(403, ['ok' => false]);

// Anti-spam simple : 1 requête / 20 s par IP
$lock = sys_get_temp_dir() . '/wa_' . md5($_SERVER['REMOTE_ADDR'] ?? '');
if (is_file($lock) && time() - filemtime($lock) < 20) out(429, ['ok' => false]);
touch($lock);

$in = json_decode(file_get_contents('php://input'), true);
if (!is_array($in) || !empty($in['website'])) out(400, ['ok' => false]); // honeypot

// Les paramètres de template WhatsApp n'acceptent ni retours à la ligne ni tabulations
$clean = function ($v, int $max = 200): string {
    $v = trim(preg_replace('/\s+/u', ' ', (string)($v ?? '')));
    $v = mb_substr($v, 0, $max);
    return $v === '' ? '-' : $v;
};

$name  = $clean(trim(($in['first_name'] ?? '') . ' ' . ($in['last_name'] ?? '')), 80);
$phone = $clean($in['phone'] ?? '', 30);
$email = $clean($in['email'] ?? '', 100);
$summary = $clean(implode(' | ', array_filter([
    'De: ' . $clean($in['pickup'] ?? '', 80),
    'Vers: ' . $clean($in['destination'] ?? '', 80),
    'Le ' . $clean($in['date'] ?? '', 20) . ' a ' . $clean($in['time'] ?? '', 10),
    $clean($in['passengers'] ?? '', 5) . ' pax',
    $clean($in['luggage'] ?? '', 5) . ' bagages',
    $clean($in['trip_type'] ?? '', 20),
    'Enfants: ' . $clean($in['children'] ?? '', 40),
    'Animaux: ' . $clean($in['pets'] ?? '', 40),
    'Demande: ' . $clean($in['special_request'] ?? '', 100),
    'Message: ' . $clean($in['message'] ?? '', 200),
])), 900);

// Modèle "nouveau_lead" : {{1}} entreprise, {{2}} nom, {{3}} téléphone, {{4}} e-mail, {{5}} message
$payload = [
    'messaging_product' => 'whatsapp',
    'to' => $config['recipient'],
    'type' => 'template',
    'template' => [
        'name' => $config['template_name'],
        'language' => ['code' => $config['template_lang']],
        'components' => [[
            'type' => 'body',
            'parameters' => [
                ['type' => 'text', 'text' => $config['company_name']],
                ['type' => 'text', 'text' => $name],
                ['type' => 'text', 'text' => $phone],
                ['type' => 'text', 'text' => $email],
                ['type' => 'text', 'text' => $summary],
            ],
        ]],
    ],
];

$ch = curl_init("https://graph.facebook.com/v21.0/{$config['phone_number_id']}/messages");
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $config['access_token'],
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => json_encode($payload),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 10,
]);
$res = curl_exec($ch);
$code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($code >= 200 && $code < 300) out(200, ['ok' => true]);
error_log('WhatsApp API error ' . $code . ': ' . $res);
out(502, ['ok' => false]);
