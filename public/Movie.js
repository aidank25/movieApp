class Movie{
    id;
    title;
    upCount;
    downCount;
    imageRef;

    constructor(movieJson){
        this.id = movieJson.id;
        this.title = movieJson.title;
        this.upCount = movieJson.thumbs_up_count;
        this.downCount = movieJson.thumbs_down_count;
        this.imageRef = movieJson.image_ref;
    }

    createCard(){
        let svg_height_width = 20;

        return `
        <div class="card">
            <img class="poster" src="${this.imageRef}">
            <div class="movie-title"><span>${this.title}</span></div>
            <div class="card-bottom">
                <button onClick=putVote(${this.id},"thumbs_up_count") class="vote-button")><svg class="up-svg" xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" width="${svg_height_width}" height="${svg_height_width}"><path d="M13.5,24h-3c-1.93,0-3.5-1.57-3.5-3.5v-7.5h-1.64c-1.37,0-2.59-.82-3.1-2.08s-.23-2.7,.73-3.66L8.96,1.26c1.68-1.67,4.4-1.68,6.08,0,0,0,5.97,6,5.97,6,.96,.96,1.25,2.4,.73,3.66-.52,1.26-1.73,2.08-3.1,2.08h-1.65v7.5c0,1.93-1.57,3.5-3.5,3.5Zm-5-14c.83,0,1.5,.67,1.5,1.5v9c0,.28,.22,.5,.5,.5h3c.27,0,.5-.23,.5-.5V11.5c0-.83,.67-1.5,1.5-1.5h3.14c.15,0,.27-.08,.33-.23s.03-.28-.08-.4L12.92,3.38c-.51-.5-1.33-.5-1.83,0l-5.97,6c-.12,.12-.14,.25-.08,.4,.06,.15,.17,.22,.34,.23h3.13Z"/></svg></button>
                <p id=${"thumbs_up_count_" + this.id}>${this.upCount}</p>

                <button onClick=putVote(${this.id},"thumbs_down_count") class="vote-button"><svg xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24" width="${svg_height_width}" height="${svg_height_width}"><path d="M12,24c-1.1,0-2.2-.42-3.04-1.25l-5.98-6c-.96-.96-1.25-2.4-.73-3.66,.52-1.26,1.74-2.08,3.1-2.08h1.64V3.5c0-1.93,1.57-3.5,3.5-3.5h3c1.93,0,3.5,1.57,3.5,3.5v7.5h1.64c1.37,0,2.58,.83,3.1,2.08,.52,1.26,.23,2.7-.73,3.66l-5.97,5.99s0,0,0,0c-.84,.84-1.94,1.25-3.04,1.25ZM5.36,14c-.16,0-.27,.08-.33,.23-.06,.15-.04,.28,.08,.4l5.98,6c.5,.5,1.32,.5,1.83,0l5.97-6c.12-.12,.14-.25,.08-.4s-.17-.23-.34-.23h-3.13c-.83,0-1.5-.67-1.5-1.5V3.5c0-.27-.23-.5-.5-.5h-3c-.28,0-.5,.22-.5,.5V12.5c0,.83-.67,1.5-1.5,1.5h-3.14Z"/></svg></button>
                <p id=${"thumbs_down_count_" + this.id}>${this.downCount}</p>
            </div>
        </div>
        `
    }
}

// if the title is too long and overflows make it scroll on hover
function fixTitleOverflow(){
    var titleElements = $(".movie-title");

    for(var titleElement of titleElements){
        var outerWidth = titleElement.offsetWidth;
        var innerWidth = titleElement.firstChild.offsetWidth;

        if(innerWidth > outerWidth){
            titleElement.classList.add("scrollable-title");
            console.log("'" + titleElement.firstChild.innerHTML + "'" + " made scrollable");
        }
    }

}