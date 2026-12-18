<?php

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Load SMTP Configuration
// ===================
// Edit smtp-config.php to set up your SMTP details
$smtp_config = file_exists('smtp-config.php') ? include('smtp-config.php') : array();

// Log file for debugging
$log_file = 'email_debug.log';

// Get form data
$method = $_SERVER['REQUEST_METHOD'];

$c = true;
$message = "";

if ($method === 'POST') {
    $project_name = trim($_POST["project_name"]);
    $admin_email  = trim($_POST["admin_email"]);
    $form_subject = trim($_POST["form_subject"]);

    foreach ($_POST as $key => $value) {
        if ($value != "" && $key != "project_name" && $key != "admin_email" && $key != "form_subject") {
            $message .= "
            " . (($c = !$c) ? '<tr>':'<tr style="background-color: #f8f8f8;">') . "
                <td style='padding: 10px; border: #e9e9e9 1px solid;'><b>$key</b></td>
                <td style='padding: 10px; border: #e9e9e9 1px solid;'>$value</td>
            </tr>
            ";
        }
    }
} else if ($method === 'GET') {
    $project_name = trim($_GET["project_name"]);
    $admin_email  = trim($_GET["admin_email"]);
    $form_subject = trim($_GET["form_subject"]);

    foreach ($_GET as $key => $value) {
        if ($value != "" && $key != "project_name" && $key != "admin_email" && $key != "form_subject") {
            $message .= "
            " . (($c = !$c) ? '<tr>':'<tr style="background-color: #f8f8f8;">') . "
                <td style='padding: 10px; border: #e9e9e9 1px solid;'><b>$key</b></td>
                <td style='padding: 10px; border: #e9e9e9 1px solid;'>$value</td>
            </tr>
            ";
        }
    }
}

$message = "<table style='width: 100%;'>$message</table>";

// Try SMTP first, fallback to PHP mail()
$email_sent = false;

// Log attempt
file_put_contents($log_file, date('[Y-m-d H:i:s] ') . "Form submitted\n", FILE_APPEND);
file_put_contents($log_file, "TO: $admin_email\n", FILE_APPEND);
file_put_contents($log_file, "FROM: " . $smtp_config['from_email'] . "\n", FILE_APPEND);

// Attempt SMTP
if (!empty($smtp_config['username']) && !empty($smtp_config['password']) && 
    $smtp_config['password'] != 'YOUR_APP_PASSWORD_HERE') {
    file_put_contents($log_file, "Attempting SMTP...\n", FILE_APPEND);
    $email_sent = send_smtp_email(
        $admin_email,
        $form_subject,
        $message,
        $smtp_config
    );
    
    if ($email_sent) {
        file_put_contents($log_file, "SMTP: Email sent successfully!\n", FILE_APPEND);
        echo json_encode(['status' => 'success', 'message' => 'Email sent via SMTP']);
    } else {
        file_put_contents($log_file, "SMTP: Failed, trying fallback...\n", FILE_APPEND);
    }
}

// Fallback to basic PHP mail if SMTP not configured or failed
if (!$email_sent) {
    function adopt($text) {
        return '=?UTF-8?B?'.Base64_encode($text).'?=';
    }

    $headers = "MIME-Version: 1.0" . PHP_EOL .
    "Content-Type: text/html; charset=utf-8" . PHP_EOL .
    'From: '.adopt($project_name).' <'.$smtp_config['from_email'].'>' . PHP_EOL .
    'Reply-To: '.$smtp_config['from_email'].'' . PHP_EOL;

    $result = mail($admin_email, adopt($form_subject), $message, $headers);
    
    if ($result) {
        file_put_contents($log_file, "PHP mail(): Email sent successfully!\n", FILE_APPEND);
        echo json_encode(['status' => 'success', 'message' => 'Email sent via PHP mail']);
    } else {
        file_put_contents($log_file, "PHP mail(): Failed!\n", FILE_APPEND);
        echo json_encode(['status' => 'error', 'message' => 'Failed to send email']);
    }
}

file_put_contents($log_file, "---\n", FILE_APPEND);

// SMTP Function
function send_smtp_email($to, $subject, $body, $config) {
    global $log_file;
    
    $headers = "From: " . $config['from_name'] . " <" . $config['from_email'] . ">\r\n";
    $headers .= "Reply-To: " . $config['from_email'] . "\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";

    // Create socket connection (with SSL support for port 465)
    $host = ($config['port'] == 465) ? 'ssl://' . $config['host'] : $config['host'];
    file_put_contents($log_file, "Connecting to: $host:" . $config['port'] . "\n", FILE_APPEND);
    
    $smtp = fsockopen($host, $config['port'], $errno, $errstr, 30);
    
    if (!$smtp) {
        file_put_contents($log_file, "Connection failed: $errno - $errstr\n", FILE_APPEND);
        return false;
    }
    
    file_put_contents($log_file, "Connected successfully\n", FILE_APPEND);

    // Read greeting
    $response = fgets($smtp, 515);
    file_put_contents($log_file, "Server greeting: $response", FILE_APPEND);
    
    // Send EHLO and read all multiline responses
    fputs($smtp, "EHLO " . $_SERVER['SERVER_NAME'] . "\r\n");
    do {
        $response = fgets($smtp, 515);
        file_put_contents($log_file, "EHLO response: $response", FILE_APPEND);
    } while (substr($response, 3, 1) == '-'); // Read until we get a line without '-' after code
    
    // Start TLS only if port 587 (port 465 already uses SSL)
    if ($config['port'] == 587) {
        fputs($smtp, "STARTTLS\r\n");
        $response = fgets($smtp, 515);
        stream_socket_enable_crypto($smtp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
        fputs($smtp, "EHLO " . $_SERVER['SERVER_NAME'] . "\r\n");
        do {
            $response = fgets($smtp, 515);
        } while (substr($response, 3, 1) == '-');
    }
    // Port 465 uses SSL from the start, no STARTTLS needed
    
    // Authenticate
    file_put_contents($log_file, "Authenticating with: " . $config['username'] . "\n", FILE_APPEND);
    fputs($smtp, "AUTH LOGIN\r\n");
    $response = fgets($smtp, 515);
    file_put_contents($log_file, "AUTH LOGIN response: $response", FILE_APPEND);
    
    fputs($smtp, base64_encode($config['username']) . "\r\n");
    $response = fgets($smtp, 515);
    file_put_contents($log_file, "Username response: $response", FILE_APPEND);
    
    fputs($smtp, base64_encode($config['password']) . "\r\n");
    $response = fgets($smtp, 515);
    file_put_contents($log_file, "Password response: $response", FILE_APPEND);
    
    // Check authentication
    if (substr($response, 0, 3) != "235") {
        file_put_contents($log_file, "Auth failed: Expected 235, got: $response\n", FILE_APPEND);
        fclose($smtp);
        return false;
    }
    
    file_put_contents($log_file, "Authentication successful\n", FILE_APPEND);
    
    // Send email
    fputs($smtp, "MAIL FROM: <" . $config['from_email'] . ">\r\n");
    $response = fgets($smtp, 515);
    file_put_contents($log_file, "MAIL FROM response: $response", FILE_APPEND);
    
    fputs($smtp, "RCPT TO: <" . $to . ">\r\n");
    $response = fgets($smtp, 515);
    file_put_contents($log_file, "RCPT TO response: $response", FILE_APPEND);
    
    fputs($smtp, "DATA\r\n");
    $response = fgets($smtp, 515);
    
    // Send headers and body
    fputs($smtp, $headers . "\r\n");
    fputs($smtp, "Subject: " . $subject . "\r\n\r\n");
    fputs($smtp, $body . "\r\n.\r\n");
    $response = fgets($smtp, 515);
    file_put_contents($log_file, "DATA response: $response", FILE_APPEND);
    
    // Quit
    fputs($smtp, "QUIT\r\n");
    fclose($smtp);
    
    file_put_contents($log_file, "Email sent successfully via SMTP\n", FILE_APPEND);
    return true;
}
