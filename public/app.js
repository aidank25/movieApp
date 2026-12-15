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
async function ajaxPUT(data){
    return $.ajax({
        url: API_URL,
        type: "PUT",
        data: data,
        success: function (response){
            console.log("PUT Success");
            console.log(response);
        },
        error: function (error){
            console.log("fail");
            console.log(`Error ${error}`);
        }
    });
}

async function loadMovies(){
    $("#movie-box").empty();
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

async function putVote(id, voteType){
    const data = JSON.stringify({
        id: id,
        vote_type: voteType
    });
    const response = await ajaxPUT(data);

    htmlid = "#"+voteType+"_"+id;
    old = $(htmlid).text();
    $(htmlid).text(parseInt(old) + 1);
}
