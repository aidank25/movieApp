const API_URL = "./api";
async function loadMovies(){
    const response = await fetch(API_URL);

    console.log(response);

    const result = await response.json();

    $("#movie-button").after(`<p>${result[0].title}</p>`);

    for (i in result){
        const row = document.createElement('tr');
        row.innerHTML =`
            <td>${result[i].id}</td>
            <td>${result[i].title}</td>
            <td>${result[i].thumbs_up_count}</td>
            <td></td>
        `;
        $("#tableBody").append(row);
    }
        
}