class Movie{
    id;
    title;
    upCount;
    downCount;
    imageRef;

    constructor(json){
        this.id = json.id;
        this.title = json.title;
        this.upCount = json.thumbs_up_count;
        this.downCount = json.thumbs_down_count;
        this.imageRef = json.image_ref;
    }

    createCard(){
        return `
        <div class="item">
        <div class="card">
            <img class="poster" src="${this.imageRef}">
            <p class="movie-title">${this.title}</p>
            <div class="card-bottom">

                <button onClick=putVote(${this.id},"thumbs_up_count")>up</button>
                <p id=${"thumbs_up_count_" + this.id}>${this.upCount}</p>

                <button onClick=putVote(${this.id},"thumbs_down_count")>down</button>
                <p id=${"thumbs_down_count_" + this.id}>${this.downCount}</p>
            </div>
        </div>
        </div>`
    }
}