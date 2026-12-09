<?php

header('Content-Type: application/json');  

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {  
case 'GET':  
require '../../src/get.php';  
break;

case 'PUT':
require '../../src/put.php';
break;

default:  

http_response_code(405);  

echo json_encode(["status" => "error", "message" => "Invalid request method"]);  

}

?>