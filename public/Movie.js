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
                <button>up</button>
                <p>${this.upCount}</p>
                <button>down</button>
                <p>${this.downCount}</p>
            </div>
        </div>
        </div>`
    }
}