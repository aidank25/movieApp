<?php 
require_once __DIR__ . '/db.php';


$body = json_decode(file_get_contents('php://input'), true);
$vote = $body['vote_type'];
$movieId = $body['id'];

if ($vote == "thumbs_up_count"){
    $sql = "UPDATE movies SET thumbs_up_count = thumbs_up_count + 1 WHERE id = ?;";
}
else{
    $sql = "UPDATE movies SET thumbs_down_count = thumbs_down_count + 1 WHERE id = ?;";
}


$connection->execute_query($sql,[$movieId]);


?>