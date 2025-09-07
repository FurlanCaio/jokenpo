// Pega todas as opções
let opcoes = document.querySelectorAll(".opcao");
let opcoes_computador = ["pedra", "papel", "tesoura"];
let resultado = document.getElementById("resultado");
let vencedor = document.getElementById("vencedor");


async function sleep(ms){
     return new Promise(resolve => setTimeout(resolve, ms)); 
    };

opcoes.forEach(opcao => {
    opcao.addEventListener("click",  async () => {
        let escolha = opcao.dataset.valor;
        console.log("Você escolheu:", escolha);
        resultado.innerHTML = "Computador está escolhendo...";
        vencedor.innerHTML = "";
        await sleep(2000);
        indiceAleatorio = Math.floor(Math.random() * opcoes_computador.length)
        escolhaComputador = opcoes_computador[indiceAleatorio]
        resultado.innerHTML = `Computador escolheu: ${escolhaComputador} <br>` + `Você escolheu: ${escolha}`;
        jogar(escolha);
    });
});

function jogar(minhaEscolha) {
    if (minhaEscolha === escolhaComputador) {
        vencedor.innerHTML = "Empate!";
    }
    else if ((minhaEscolha === "pedra" && escolhaComputador === "tesoura") ||
             (minhaEscolha === "papel" && escolhaComputador === "pedra") ||
             (minhaEscolha === "tesoura" && escolhaComputador === "papel")) {
        vencedor.innerHTML = "Você venceu!";
    } else {
        vencedor.innerHTML = "Computador venceu!";
    }
}
