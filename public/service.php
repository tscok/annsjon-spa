<?php
// Receives the volunteer application form (app/api/form-client.ts) and mails
// it to volunteer@. The app reads "status" in the JSON body: 200 or 400.

header('Content-Type: application/json; charset=utf-8');

function respond(int $status): never
{
  echo json_encode(['status' => $status]);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  header('Allow: POST');
  respond(405);
}

// Unticked checkboxes aren't posted, and nationality is only asked in English.
function field(string $name): string
{
  $value = $_POST[$name] ?? '';
  return is_string($value) ? trim($value) : '';
}

function html(string $value): string
{
  return nl2br(htmlspecialchars($value, ENT_QUOTES, 'UTF-8'), false);
}

$email = field('email');
$about = field('about');

// The browser checks these too, but the endpoint can be posted to directly.
// FILTER_VALIDATE_EMAIL also rejects line breaks, so $email is safe in a header.
// "extra" is the form's hidden honeypot field: only bots fill it in. A 400
// rather than a fake success, so a person whose browser filled it in sees
// the error page and its fallback instead of being silently dropped.
if (
  filter_var($email, FILTER_VALIDATE_EMAIL) === false ||
  $about === '' ||
  field('extra') !== ''
) {
  respond(400);
}

$rows = [
  'First name' => field('fname'),
  'Last name' => field('lname'),
  'Gender' => field('gender'),
  'Birthyear' => field('birth'),
  'Email' => $email,
  'Phone' => field('phone'),
  'Nationality' => field('nationality'),
  'Arrives by car' => field('car') === 'on' ? 'Yes' : 'No',
  'Driving license' => field('driver') === 'on' ? 'Yes' : 'No',
];

$details = '';
foreach ($rows as $label => $value) {
  $details .= "<strong>$label:</strong> " . html($value) . "<br>\r\n";
}

$timeframe = html(field('timeframe'));
$about = html($about);

$message = <<<HTML
<html>
<head>
<title>Applying for volunteer</title>
</head>
<body style="color:#333333;">
<p>Hello,<br>I would like to volunteer!</p>
<p>
$details</p>
<p><strong>Timeframe:</strong><br>
$timeframe</p>
<p><strong>About me:</strong><br>
$about</p>
</body>
</html>
HTML;

// Headers must be ASCII. Encoded by hand so it doesn't depend on mbstring.
$subject =
  '=?UTF-8?B?' .
  base64_encode('Volunteer at Lake Ånnsjön Bird Observatory') .
  '?=';

$headers = [
  'MIME-Version' => '1.0',
  'Content-Type' => 'text/html; charset=utf-8',
  'From' => 'noreply@annsjon.org',
  'Reply-To' => $email,
];

$sent = mail('volunteer@annsjon.org', $subject, $message, $headers);

respond($sent ? 200 : 400);
