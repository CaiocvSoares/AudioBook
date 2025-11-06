const botaoPlayPause = document.getElementById("play-pause");
const audio = document.getElementById("audio-capitulo");
const textoCapitulo = document.getElementById("capitulo");
const botaoCapituloAnterior = document.getElementById("anterior");
const botaoProximoCapitulo = document.getElementById("proximo");
const qtdCapitulos = 10;


let taTocando = false;
let capituloAtual = 1;


function tocarFaixa(){
    console.log("Clicou");
    audio.play();
    taTocando = true;
    console.log("Deu Play");

    botaoPlayPause.classList.add('tocando');
}

function pausarFaixa(){
    console.log("Clicou");
    audio.pause();
    taTocando = false;
    console.log("Deu Pause");

    botaoPlayPause.classList.remove('tocando');
}

function tocarOuPausar(){
    if(taTocando === true){
        pausarFaixa();
    }
    else{
        tocarFaixa();
    }
}

function proximocapitulo(){
    pausarFaixa();

    if(capituloAtual < 10){
        capituloAtual = capituloAtual + 1;
    }else {
        capituloAtual = 1;
    }

    audio.src = "/audios/"+ capituloAtual +".mp3"
    textoCapitulo.innerText = "Capitulo " + capituloAtual;
}

function capituloAnterior(){
    pausarFaixa();
    
    if(capituloAtual === 1){
        capituloAtual = qtdCapitulos;
    } else {
        capituloAtual = capituloAtual - 1;
    }

    audio.src = "/audios/"+ capituloAtual +".mp3"
    textoCapitulo.innerText = "Capitulo " + capituloAtual;
}

botaoPlayPause.addEventListener("click", tocarOuPausar);
botaoCapituloAnterior.addEventListener("click", capituloAnterior);
botaoProximoCapitulo.addEventListener("click", proximocapitulo);