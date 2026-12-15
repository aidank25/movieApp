<?php 
require_once __DIR__ . '/db.php';

try{
    $body = json_decode(file_get_contents('php://input'), true);
    $vote = $body['vote_type'];
    $movieId = $body['id'];

    if ($vote == "thumbs_up_count"){
        $sql = "UPDATE movies SET thumbs_up_count = thumbs_up_count + 1 WHERE id = ?;";
    }
    else{
        $sql = "UPDATE movies SET thumbs_down_count = thumbs_down_count + 1 WHERE id = ?;";
    }

    // update movie record
    $connection->execute_query($sql,[$movieId]);

    // return updated movie record
    $sql = "SELECT * FROM movies WHERE id = ?";
    $result = $connection->execute_query($sql,[$movieId]);

    echo json_encode($result->fetch_assoc());
    return;
}
catch (Exception $e){
    header($_SERVER["SERVER_PROTOCOL"] . " 500 Internal Server Error", true, 500);
    echo json_encode(array("success" => false, "message" => $e->getMessage()));
    return;

}


?>