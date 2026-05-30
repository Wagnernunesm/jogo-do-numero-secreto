let listaDeNumerosSorteados = []
let numeroLimite = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1
console.log(numeroSecreto);
function exibirTextoNaTela(tag, texto){ 
    let campo = document.querySelector(tag)
    campo.innerHTML = texto
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.1} )
}

function exibirMensagemInicial() {
   exibirTextoNaTela("h1", "desafio do numero secreto");
   exibirTextoNaTela("p", "escolha um numero entre 1 e 100");   
}
exibirMensagemInicial()

function verificarChute() {
   let chute = document.querySelector("input").value;
    if (chute == numeroSecreto){
        exibirTextoNaTela("h1", "Parabéns, Você acertou o número secreto")
        let = tentativa = tentativas > 1 ? "tentativas" : "tentativa"
        let mensagemTentativas = `voce acertou o numero secreto com ${tentativas} ${tentativa}`
        exibirTextoNaTela("p", mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute("disabled");
    }   else   {
        if (chute > numeroSecreto) {
            exibirTextoNaTela("h1", "o numero secreto e MENOR que o chute");
            exibirTextoNaTela("p", "tente novamente");  
        } else {
            if (chute < numeroSecreto) {
                exibirTextoNaTela("h1", "o numero secreto e MAIOR que  o chute");
                exibirTextoNaTela("p", "tente novamente");
            }
            tentativas++;
            
        } 
    } limparCampo()
    
}
function gerarNumeroAleatorio(){
 let numeroEscolhido = parseInt(Math.random() *  numeroLimite + 1);
 let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

 if (quantidadeDeElementosNaLista == numeroLimite) {
    listaDeNumerosSorteados =[];
 }

 if (listaDeNumerosSorteados.includes(numeroEscolhido)){
    return gerarNumeroAleatorio()
 } else {
    listaDeNumerosSorteados.push(numeroEscolhido);  
    console.log(listaDeNumerosSorteados)
    return numeroEscolhido;
 }
}

function limparCampo() {
    chute = document.querySelector("input");
    chute.value = "";
}
function reiniciarOJogo() { 
    numeroSecreto = gerarNumeroAleatorio()
    limparCampo()
    tentativas = 1
    exibirMensagemInicial()
console.log(numeroSecreto)
document.getElementById("reiniciar").setAttribute("disabled", true)
}