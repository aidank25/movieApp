<?php

header('Content-Type: application/json');  

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {  
//TODO: implement POST PUT DELETE
case 'GET':  
require '../../src/get.php';  
break;

default:  

http_response_code(405);  

echo json_encode(["status" => "error", "message" => "Invalid request method"]);  

}

?>