class Movie{
    id;
    title;
    upCount;
    downCount;

    constructor(json){
        this.id = json.id;
        this.title = json.title;
        this.upCount = json.thumbs_up_count;
        this.downCount = json.thumbs_down_count;
    }

    createCard(){
        return `
        <div class="card">
            <img class="poster" src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fs3.amazonaws.com%2Fnightjarprod%2Fcontent%2Fuploads%2Fsites%2F4%2F2018%2F04%2F03143539%2FFireWalkWithMe-Poster.jpg&f=1&nofb=1&ipt=ba7c379a6bd5e0625104125eebbb75e176843d6b4a976912ba329d1730f447be&ipo=images">
            <p class="movie-title">${this.title}</p>
            <button>up vote</button>
            <p>${this.upCount}</p>
            <button>down vote</button>
            <p>${this.downCount}</p>
        </div>`
    }
}