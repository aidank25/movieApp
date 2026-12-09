<?php 
require_once __DIR__ . '/db.php';

$sql = "SELECT * FROM movies";
$result = $connection->query($sql);
$result_arr = array();

while($row = $result->fetch_assoc()){
    $result_arr[] = $row;
}

echo json_encode($result_arr);
?>
