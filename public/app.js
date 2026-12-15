const API_URL = "./api";


async function ajaxGET(){
    return $.ajax({
        url: API_URL,
        type: "GET",
        success: function (data){
            console.log(data);
        },
        error: function (error){
            console.log(`Error ${error}`);
        }
    });
}

async function loadMovies(){
    //get movie data
    const result = await ajaxGET();
    //load movie data on to page
    const movies = {};
    for(i in result){
        movies[i] = new Movie(result[i]);
        $("#movie-box").append(movies[i].createCard());
    }

    // make long movie titles scroll on hover
    fixTitleOverflow();
}

async function putVote(id,voteType){
    const response = await fetch(API_URL, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            id: id,
            vote_type: voteType
        })
    });
    htmlid = "#"+voteType+"_"+id;
    old = $(htmlid).text();
    console.log(old);
    $(htmlid).text(parseInt(old) + 1);
    console.log($(htmlid).text());
    console.log(response);
}
