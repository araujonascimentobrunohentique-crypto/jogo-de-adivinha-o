
const resultado = document.getElementById("resultado");
let numerosecreto = Math.floor(Math.random() * 100) + 1;
let tenttativas = 0; //começa do zero
let limiteMaximo = 100;
let chancesMaximas = 5; // limite de chances
let historico = [];
let pontuacao = 100;


function escolherDificuldade(nivel) {
    if (nivel === 'facil') {
        limiteMaximo = 10;
        chancesMaximas = 3;
    } else if (nivel === 'medio') {
        limiteMaximo = 50;
        chancesMaximas = 5;
    } else if (nivel === 'dificil') {
        limiteMaximo = 100;
        chancesMaximas = 7;
    }

    const campochute = document.getElementById('input');
    campochute.placeholder = "Tente de 1 a " + limiteMaximo;
    Resetar();
}

function adivinha() {
    const campochute = document.getElementById('input');
    const chute = Number(campochute.value);
    const listaHTML = document.getElementById('historico');
    const pontosHTML = document.getElementById("pontuacao");

    if (!campochute.value) return;

    tenttativas++;
    historico.push(chute); //manda para a array

    listaHTML.innerText = historico.join(", ");

   

    // logica do jogo
    
    if (chute === numerosecreto) {
        pontuacao += 30;
        pontosHTML.innerText = pontuacao;
        resultado.innerText = "Acertou.🧠";
        resultado.style.color = "green";
        document.getElementById("btn-palpite").disabled = true;
        return;
    }


    pontuacao -= 10;
    if (pontuacao < 0) pontuacao = 0;
    pontosHTML.innerText = pontuacao;

     if ( pontuacao <=0 || (tenttativas >= chancesMaximas && chute !== numerosecreto)) {
        resultado.innerText = "Perdeu o jogo! O número era " + numerosecreto;
        resultado.style.color = "black";
        document.getElementById("btn-palpite").disabled = true; //trava do botão
        return;
    }


    if (chute > numerosecreto) {    
        pontosHTML.innerText = pontuacao;
        resultado.innerText = "Errou. numero Menor.";
        resultado.style.color = "red";
    } else {
        resultado.innerText = "Errou. numero Maior.";
        resultado.style.color = "red";

}
        // deixa o input vazio
        campochute.value = "";
        campochute.focus();
    
}
    function Resetar() {
        numerosecreto = Math.floor(Math.random() * limiteMaximo) + 1;
        tenttativas = 0;
        historico = []; // Esvazia a lista

        // limpa
        document.getElementById('historico').innerText = "";
        resultado.innerText = "";

        // limpa
        const campochute = document.getElementById('input');
        campochute.value = "";
        campochute.focus();

        // destrava o botao
        const btnPalpite = document.getElementById("btn-palpite");
        if (btnPalpite) btnPalpite.disabled = false;

        pontuacao = 100;
        document.getElementById('pontuacao').innerText = "100";

    }

    Resetar();