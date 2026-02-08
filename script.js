const corazon = document.querySelector(".corazon");
const envoltura = document.querySelector(".envoltura-sobre");
const carta = document.querySelector(".carta");
const musica = document.getElementById("musica");

const play = document.getElementById("play");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

corazon.addEventListener("click", () => {
    envoltura.classList.add("abierto");
    carta.classList.add("abierta");
    musica.play();
});

play.addEventListener("click", () => {
    musica.paused ? musica.play() : musica.pause();
});

prev.addEventListener("click", () => {
    musica.currentTime = Math.max(0, musica.currentTime - 10);
});

next.addEventListener("click", () => {
    musica.currentTime += 10;
});

/* Lluvia de R + corazones */
const lluvia = document.querySelector(".lluvia");
const simbolos = ["R", "💜"];

for (let i = 0; i < 35; i++) {
    const s = document.createElement("span");
    s.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = 4 + Math.random() * 6 + "s";
    s.style.fontSize = 1 + Math.random() * 2 + "rem";
    lluvia.appendChild(s);
}

const canciones = [
    { src: "audio/Los Autenticos Decadentes  Corazon - Lilo1192.mp3", nombre: "Corazón" },
    { src: "audio/Los Auténticos Decadentes - Loco (Tu Forma De Ser) (Official Audio) - LOSDECADENTESVEVO.mp3", nombre: "Loco" },
    { src: "audio/Zoé - Campo De Fuerza (Lyric Video) - ZoeVEVO.mp3", nombre: "Campo de Fuerza" },
    { src: "audio/Enamorado tuyo - El Cuarteto de Nos.mp3", nombre: "Enamorado tuyo" },
    { src: "audio/Viento - Caifanes.mp3", nombre: "Viento" },
    { src: "audio/No Dejes Que... - Caifanes.mp3", nombre: "No dejes que" },
    { src: "audio/Vicente Fernández - Un Millón de Primaveras (Letra Oficial) - vicentefernandezVEVO.mp3", nombre: "Un millon de primaveras" },
    { src: "audio/Wham Bam Shang-A-Lang - Silver.mp3", nombre: "Wham Bang Shang a Lang" },
    { src: "audio/The Outfield - Your Love (Official HD Video) - TheOutfieldVEVO.mp3", nombre: "Your love" },
    { src: "audio/Phillip Phillips - Gone, Gone, Gone - PhilPhillipsVEVO.mp3", nombre: "Gone Gone" }
];

let indice = 0;

const audio = document.getElementById("musica");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const titulo = document.getElementById("titulo-cancion");
const vinilo = document.getElementById("vinilo");

function cargarCancion() {
    audio.src = canciones[indice].src;
    titulo.textContent = canciones[indice].nombre;
}

cargarCancion();

playBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
        vinilo.classList.add("girando");
    } else {
        audio.pause();
        playBtn.textContent = "▶";
        vinilo.classList.remove("girando");
    }
});

nextBtn.addEventListener("click", () => {
    indice = (indice + 1) % canciones.length;
    cambiarCancion();
});

prevBtn.addEventListener("click", () => {
    indice = (indice - 1 + canciones.length) % canciones.length;
    cambiarCancion();
});

function cambiarCancion() {
    cargarCancion();
    audio.play();
    playBtn.textContent = "⏸";
    vinilo.classList.add("girando");
}

audio.addEventListener("ended", () => {
    indice = (indice + 1) % canciones.length;
    cambiarCancion();
});
