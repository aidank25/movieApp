<?php 

$servername = "database";
$username = "root";
$password = "my-secret-pw";
$databaseName = "movie_app_database";

$connection = new mysqli($servername, $username, $password, $databaseName);

// Check connection
if ($connection->connect_error) {
  http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
    exit;
}
?>