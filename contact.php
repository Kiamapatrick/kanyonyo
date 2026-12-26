<?php
// Set both addresses before going live. FROM must be a mailbox on this domain.
const TO = 'info@apsis.co.ke';
const FROM = 'website@kanyonyo-cpa.co.ke';
header('Content-Type: application/json');
function done($ok, $code = 200) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') done(false, 405);
if (!empty($_POST['website'])) done(true); // spam trap
function field($k, $max) { $v = $_POST[$k] ?? ''; return is_string($v) ? mb_substr(trim($v), 0, $max) : ''; }
$name = str_replace(["\r", "\n"], ' ', field('n', 100));
$email = filter_var(field('e', 150), FILTER_VALIDATE_EMAIL);
$subject = str_replace(["\r", "\n"], ' ', field('s', 150)) ?: 'Website enquiry';
$message = field('m', 5000);
if (!$name || !$email || !$message) done(false, 422);
$headers = ['From' => FROM, 'Reply-To' => $email, 'Content-Type' => 'text/plain; charset=UTF-8'];
$ok = mail(TO, mb_encode_mimeheader($subject, 'UTF-8'), "$message\n\n$name\n$email", $headers);
done($ok, $ok ? 200 : 500);
