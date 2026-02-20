<?php
/**
 * PAF-IAST Contact Form Handler — contact.php
 * Receives JSON POST, sanitizes, validates, and sends email via PHP mail()
 * Configure $to and $smtp settings as needed.
 */

// Config
$to          = 'info@paf-iast.edu.pk';   // Change to your recipient email
$fromName    = 'PAF-IAST Website';
$fromEmail   = 'noreply@paf-iast.edu.pk';
$subjectPrefix = '[PAF-IAST Contact Form]';

// Security headers
header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Read & decode JSON body
$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

// Sanitize helper
function clean($str) {
    return htmlspecialchars(strip_tags(trim($str ?? '')), ENT_QUOTES, 'UTF-8');
}

$name    = clean($data['name']    ?? '');
$email   = clean($data['email']   ?? '');
$subject = clean($data['subject'] ?? '');
$message = clean($data['message'] ?? '');

// Server-side validation
$errors = [];
if (strlen($name) < 2)          $errors[] = 'Name too short.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Invalid email.';
if (strlen($subject) < 2)       $errors[] = 'Subject required.';
if (strlen($message) < 20)      $errors[] = 'Message too short.';

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

// Rate limiting (basic — IP based via session)
session_start();
$now = time();
$sessionKey = 'last_contact_submit';
if (isset($_SESSION[$sessionKey]) && ($now - $_SESSION[$sessionKey]) < 60) {
    http_response_code(429);
    echo json_encode(['success' => false, 'message' => 'Please wait before submitting again.']);
    exit;
}
$_SESSION[$sessionKey] = $now;

// Build email
$emailSubject = $subjectPrefix . ' ' . $subject;
$body  = "PAF-IAST Contact Form Submission\n";
$body .= "================================\n\n";
$body .= "Name   : $name\n";
$body .= "Email  : $email\n";
$body .= "Subject: $subject\n\n";
$body .= "Message:\n$message\n\n";
$body .= "================================\n";
$body .= "Submitted: " . date('Y-m-d H:i:s') . "\n";
$body .= "IP: " . $_SERVER['REMOTE_ADDR'] . "\n";

$headers  = "From: $fromName <$fromEmail>\r\n";
$headers .= "Reply-To: $name <$email>\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

// Send
$sent = mail($to, $emailSubject, $body, $headers);

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Email sent successfully.']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send email. Please try again.']);
}
?>
