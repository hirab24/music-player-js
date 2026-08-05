const songs = [
    {
        title: "Midnight Dreams",
        artist: "Lo-Fi Waves",
        src: "assets/music/song1.mp3",
        cover: "assets/images/cover1.jpg"
    },
    {
        title: "Ocean Breeze",
        artist: "Chill Studio",
        src: "assets/music/song2.mp3",
        cover: "assets/images/cover2.jpg"
    },
    {
        title: "Neon Nights",
        artist: "Moon Beats",
        src: "assets/music/song3.mp3",
        cover: "assets/images/cover3.jpg"
    }
];

// Elements
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const playlist = document.getElementById("playlist");
const volume = document.getElementById("volume");

const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");

let isRepeat = false;

let currentSong = 0;
let isPlaying = false;

// Load Song
function loadSong(song){

    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;
    audio.src = song.src;

}

loadSong(songs[currentSong]);

// Play Song
function playSong(){

    audio.play();
    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fas fa-pause"></i>';
    cover.classList.add("rotate");

}

// Pause Song
function pauseSong(){

    audio.pause();
    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fas fa-play"></i>';
    cover.classList.remove("rotate");

}

// Play Button
playBtn.addEventListener("click",()=>{

    if(isPlaying){
        pauseSong();
    }else{
        playSong();
    }

});


// Next Song
function nextSong() {

    currentSong++;

    if (currentSong > songs.length - 1) {
        currentSong = 0;
    }

    loadSong(songs[currentSong]);
    playSong();
    highlightSong();

}

// Previous Song
function prevSong() {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(songs[currentSong]);
    playSong();
    highlightSong();

}

// Button Events
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Auto Next//
audio.addEventListener("ended",()=>{

    if(isRepeat){

        audio.currentTime = 0;

        playSong();

    }else{

        nextSong();

    }

});


// Song Duration Load
audio.addEventListener("loadedmetadata", () => {

    progress.max = Math.floor(audio.duration);

    let mins = Math.floor(audio.duration / 60);
    let secs = Math.floor(audio.duration % 60);

    if (secs < 10) {
        secs = "0" + secs;
    }

    duration.textContent = `${mins}:${secs}`;

});

// Progress Update
audio.addEventListener("timeupdate", () => {

    progress.value = Math.floor(audio.currentTime);

    let mins = Math.floor(audio.currentTime / 60);
    let secs = Math.floor(audio.currentTime % 60);

    if (secs < 10) {
        secs = "0" + secs;
    }

    currentTime.textContent = `${mins}:${secs}`;

});

// Seek Song
progress.addEventListener("input", () => {

    audio.currentTime = progress.value;

});

// Default Volume
audio.volume = 1;

// Volume Control
volume.addEventListener("input", () => {
    audio.volume = volume.value / 100;
});

function createPlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            🎵 ${song.title}
            <br>
            <small>${song.artist}</small>
        `;

        li.addEventListener("click", () => {

            currentSong = index;

            loadSong(songs[currentSong]);

            playSong();

            highlightSong();

        });

        playlist.appendChild(li);

    });

}

function highlightSong(){

    const items = playlist.querySelectorAll("li");

    items.forEach((item,index)=>{

        item.style.background="#f4f4f4";
        item.style.color="#000";

        if(index===currentSong){

            item.style.background="#0ea5e9";
            item.style.color="#fff";

        }

        item.classList.remove("active");

if(index===currentSong){
    item.classList.add("active");
}

    });

}

createPlaylist();
highlightSong();

document.addEventListener("keydown",(e)=>{

    if(e.code==="Space"){

        e.preventDefault();

        if(isPlaying){

            pauseSong();

        }else{

            playSong();

        }

    }

    if(e.code==="ArrowRight"){

        nextSong();

    }

    if(e.code==="ArrowLeft"){

        prevSong();

    }

});

shuffleBtn.addEventListener("click",()=>{

    let random = Math.floor(Math.random()*songs.length);

    currentSong = random;

    loadSong(songs[currentSong]);

    playSong();

    highlightSong();

});

repeatBtn.addEventListener("click",()=>{

    isRepeat = !isRepeat;

    if(isRepeat){

        repeatBtn.style.background="#22c55e";

    }else{

        repeatBtn.style.background="";

    }

});