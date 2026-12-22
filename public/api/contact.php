<?php
// Contact form handler. Active only when the site is built with FORM_ENDPOINT=/api/contact.php.
// Answers 2xx only when the server accepted the message for delivery.
declare(strict_types=1);

const MAILBOX = 'hello@myth.solutions'; // Recipient and sender: must exist on this hosting account.
const MAX_PER_HOUR = 5;                 // Per visitor.
const TYPES = ['Insurer', 'Reinsurer', 'Insurance broker', 'Reinsurance broker', 'MGA', 'Other'];
const LIMITS = ['name' => 120, 'company' => 160, 'company_type' => 40, 'email' => 254, 'myth' => 5000];

function finish(int $status, string $message): never
{
    http_response_code($status);
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex');
    if (str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $status < 300, 'message' => $message]);
    } else {
        header('Content-Type: text/plain; charset=utf-8');
        echo $message;
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finish(405, 'Method not allowed.');
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && preg_replace('#^https?://#', '', $origin) !== ($_SERVER['HTTP_HOST'] ?? '')) {
    finish(403, 'Not allowed.');
}

// Honeypot: people never see this field. Answer as usual so bots learn nothing.
if (($_POST['website'] ?? '') !== '') {
    finish(200, 'Received. Next, we review your challenge.');
}

$data = [];
foreach (LIMITS as $field => $max) {
    $value = $_POST[$field] ?? '';
    $value = is_string($value) ? trim($value) : '';
    if ($field !== 'myth') {
        $value = preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value); // No line breaks: these reach mail headers.
    }
    // UTF-8 is at most 4 bytes per character.
    if ($value === '' || $value === null || strlen($value) > $max * 4 || !preg_match('//u', $value)) {
        finish(422, 'Check the form fields.');
    }
    $data[$field] = $value;
}
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL) || !in_array($data['company_type'], TYPES, true)) {
    finish(422, 'Check the form fields.');
}

// Rate limit. Only a hash of the address is stored, in the server's temp folder.
$file = sys_get_temp_dir() . '/myth-form-' . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? ''));
$handle = @fopen($file, 'c+');
if ($handle && flock($handle, LOCK_EX)) {
    $recent = array_filter(explode("\n", (string) stream_get_contents($handle)), fn($t) => (int) $t > time() - 3600);
    if (count($recent) >= MAX_PER_HOUR) {
        finish(429, 'Too many messages. Try again later.');
    }
    $recent[] = (string) time();
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, implode("\n", $recent));
    fclose($handle);
}

$body = "Name: {$data['name']}\nCompany: {$data['company']}\nType of company: {$data['company_type']}\nWork email: {$data['email']}\n\nMyth:\n{$data['myth']}\n";
$sent = mail(
    MAILBOX,
    '=?UTF-8?B?' . base64_encode('Tell us your myth: ' . mb_strcut($data['company'], 0, 80)) . '?=',
    chunk_split(base64_encode($body)),
    [
        'From' => 'Myth website <' . MAILBOX . '>',
        'Reply-To' => $data['email'],
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=utf-8',
        'Content-Transfer-Encoding' => 'base64',
    ],
    '-f' . MAILBOX
);

$sent ? finish(200, 'Received. Next, we review your challenge.') : finish(502, 'Your message was not sent.');
