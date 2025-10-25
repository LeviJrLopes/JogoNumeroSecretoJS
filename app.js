let listaNumerosSorteados = [];
let numeroLimite = 10;

// estamos selecionando a tag h1 e editando o texto dela - nome da tag é h1
//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do numero secreto';

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'escolha um numero entre 1 e 10';

//function verificarChute (){
  //  console.log('o botão foi clicado');
//}

let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela (tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;

    //transcreve em voz o que está escrito
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.1});
}

function exibirMensagemInicial(){
    exibirTextoNaTela ('h1','jogo do numero secreto');
    exibirTextoNaTela ('p', 'escolha um numero entre 1 e 10');
}

exibirMensagemInicial();

function gerarNumeroAleatorio (){
   let numeroEscolhido = parseInt (Math.random() * numeroLimite + 1);
   let quantidadeElementosnaLista = listaNumerosSorteados.length;

   if(quantidadeElementosnaLista == numeroLimite){
      listaNumerosSorteados = [];
   }


   //aqui vai verificar se o numero ja foi sorteado
   if(listaNumerosSorteados.includes(numeroEscolhido)){
      return gerarNumeroAleatorio();
   } else {
      listaNumerosSorteados.push(numeroEscolhido);

      //para verificar o comportamento do codigo
      console.log(listaNumerosSorteados);
      return numeroEscolhido;
   }
}

function limparCampo(){
  chute = document.querySelector('input');
  chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

function limparChute (){
    chute = document.querySelector('input');
    chute.value = '';
}

function verificarChute (){
    let chute = document.querySelector('input').value;
    
    if(chute == numeroSecreto){
      exibirTextoNaTela('h1', 'Acertou');

      let palavraTentativa = tentativas > 1 ? 'tentativas':'tentativa';
      let mensagemTentativas = `voce descobriu o numero secreto com ${tentativas} ${palavraTentativa}`; 
      exibirTextoNaTela('p', mensagemTentativas);

      //aqui estamos chamando um botao pelo id e removendo o atributo disabled do botao no js
      document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
      if(chute > numeroSecreto){
        exibirTextoNaTela('p', 'o numero secreto é menor');

      } else {
        exibirTextoNaTela('p','o numero secreto é maior');
      }
      tentativas++;

      limparChute();
    }
}
