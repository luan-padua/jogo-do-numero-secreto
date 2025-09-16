let listaDeNumerosSorteados = [] ;
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio ();
let tentativas = 1; 
mensagemInicial ();

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector (tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.1} );
}

function mensagemInicial () {

exibirTextoNaTela('h1', 'jogo do numero secreto');
exibirTextoNaTela('p', 'escolha um número entre 1 e 10');
}


function verificarChute() { 
    let chute = document.querySelector ('input').value;

    if (chute == numeroSecreto) {
        exibirTextoNaTela ('h1', 'boa, acertou');

        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';

        let mensagemTentativas = `voce descobriu o numero secreto com ${tentativas} ${palavraTentativa}`;

        exibirTextoNaTela ('p', mensagemTentativas);
        document.getElementById('reiniciar'). removeAttribute ('disabled');
    } else {
       if (chute > numeroSecreto) {
            exibirTextoNaTela ('p', `o numero secreto é menor que ${chute}`);
        } else {
            exibirTextoNaTela ('p',  `o numero secreto é maior que ${chute}`);
        } 
           tentativas++;
           limparCampo();
    }
   
}

function gerarNumeroAleatorio () {
  let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
  let quantidadeDeElementos = listaDeNumerosSorteados.length;


if (quantidadeDeElementos == numeroLimite ) { 
  listaDeNumerosSorteados = [];
}


  if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
    return gerarNumeroAleatorio ();
  } else {
    listaDeNumerosSorteados.push (numeroEscolhido);
    console.log (listaDeNumerosSorteados)
    return numeroEscolhido;
  }

}

function limparCampo() {
    chute = document.querySelector ('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
     mensagemInicial ();

     document.getElementById('reiniciar').setAttribute('disabled', true);
    
}