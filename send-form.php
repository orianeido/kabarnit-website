<?php
// Kabarnit Pro-Tech: receives the contact and job application forms and emails them to info@kabarnitltd.com.
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

const TO = 'info@kabarnitltd.com';
const FROM = 'no-reply@kabarnitltd.com';
const MAX_FILE = 5 * 1024 * 1024;

function fail($code, $msg) { http_response_code($code); echo json_encode(['ok' => false, 'error' => $msg]); exit; }
function clean($v, $max = 2000) { return trim(mb_substr(str_replace(["\r", "\0"], '', (string)$v), 0, $max)); }
function oneline($v, $max = 200) { return preg_replace('/\s+/', ' ', clean($v, $max)); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405, 'POST only');
if (!empty($_POST['_honey'])) { echo json_encode(['ok' => true]); exit; }   // bot trap: pretend success

$type  = ($_POST['type'] ?? '') === 'apply' ? 'apply' : 'contact';
$name  = oneline($_POST['name'] ?? '');
$email = oneline($_POST['email'] ?? '');
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) fail(422, 'Please check your name and email.');

$labels = $type === 'apply'
  ? ['name' => 'Name', 'email' => 'Email', 'phone' => 'Phone', 'linkedin' => 'LinkedIn', 'github' => 'GitHub', 'notes' => 'Notes']
  : ['name' => 'Name', 'company' => 'Company', 'email' => 'Email', 'phone' => 'Phone', 'role' => 'Role', 'orgType' => 'Organisation type', 'country' => 'Country', 'subject' => 'Subject', 'message' => 'Message'];

$body = '';
foreach ($labels as $key => $label) {
  $val = $key === 'notes' || $key === 'message' ? clean($_POST[$key] ?? '', 5000) : oneline($_POST[$key] ?? '');
  if ($val !== '') $body .= $label . ': ' . ($key === 'notes' || $key === 'message' ? "\n" : '') . $val . "\n";
}
if ($type === 'apply') $body = 'Position: ' . oneline($_POST['position'] ?? '') . "\n" . $body;

$subject = $type === 'apply'
  ? 'Job Application: ' . oneline($_POST['position'] ?? 'Open Position') . ' | ' . $name
  : '[' . oneline($_POST['subject'] ?? 'General') . '] ' . $name . ' | ' . oneline($_POST['company'] ?? '');
$subject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

$headers = "From: Kabarnit Website <" . FROM . ">\r\nReply-To: " . $name . " <" . $email . ">\r\nMIME-Version: 1.0\r\n";
$file = $_FILES['resume'] ?? null;
$hasFile = $type === 'apply' && $file && $file['error'] === UPLOAD_ERR_OK;

if ($type === 'apply' && !$hasFile) fail(422, 'Please attach your resume.');
if ($hasFile) {
  $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
  if (!in_array($ext, ['pdf', 'doc', 'docx'], true)) fail(422, 'Resume must be a PDF or Word document.');
  if ($file['size'] > MAX_FILE) fail(422, 'Resume must be 5 MB or smaller.');
  $b = md5(uniqid('', true));
  $headers .= "Content-Type: multipart/mixed; boundary=\"$b\"\r\n";
  $msg = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n" . $body . "\r\n"
       . "--$b\r\nContent-Type: application/octet-stream; name=\"resume.$ext\"\r\nContent-Transfer-Encoding: base64\r\n"
       . "Content-Disposition: attachment; filename=\"resume.$ext\"\r\n\r\n"
       . chunk_split(base64_encode(file_get_contents($file['tmp_name']))) . "--$b--";
} else {
  $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
  $msg = $body;
}

if (!mail(TO, $subject, $msg, $headers, '-f' . FROM)) fail(500, 'Mail could not be sent.');
echo json_encode(['ok' => true]);
