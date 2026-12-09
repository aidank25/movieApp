const API_URL = "./api";


async function loadMovies(){
    const response = await fetch(API_URL);

    console.log(response);

    const result = await response.json();

    const movies = {};

    for(i in result){
        movies[i] = new Movie(result[i]);
        $("#scroll-view").append(movies[i].createCard());
    }
}