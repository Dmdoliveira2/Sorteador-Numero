const inputQuantidade = document.getElementById("quantidade");
const btnConfirmar = document.getElementById("btnConfirmar");
const btnSortear = document.getElementById("btnSortear");
const textareaNumero = document.getElementById("numero");
const btnResetar = document.getElementById("btnResetar");
const selo = document.getElementById("selo");
const listaHistorico = document.getElementById("listaHistorico");

let numerosDisponiveis = []; // aqui vamos guardar o "pool" de números

btnConfirmar.addEventListener("click", function () {
  const quantidade = Number(inputQuantidade.value);

  numerosDisponiveis = [];
  for (let i = 1; i <= quantidade; i++) {
    numerosDisponiveis.push(i);
  }

  btnSortear.disabled = false;
  textareaNumero.value = `Criado com ${quantidade} números. Pode sortear!`;
});

btnSortear.addEventListener("click", function () {
  if (numerosDisponiveis.length === 0) {
    textareaNumero.value = "Todos os números já saíram!";
    btnSortear.disabled = true;
    return;
  }

  const indiceSorteado = Math.floor(Math.random() * numerosDisponiveis.length);
  const numeroSorteado = numerosDisponiveis[indiceSorteado];

  numerosDisponiveis.splice(indiceSorteado, 1);

  selo.classList.remove("animar");
  void selo.offsetWidth; // truque pra "reiniciar" a animação
  selo.classList.add("animar");
  selo.textContent = numeroSorteado;
  textareaNumero.value = "Número sorteado!";
  listaHistorico.textContent += numeroSorteado + "-";
});
btnResetar.addEventListener("click", function () {
  numerosDisponiveis = [];
  inputQuantidade.value = "";
  textareaNumero.value = "";
  btnSortear.disabled = true;
  selo.textContent = "?";
  listaHistorico.textContent = "";
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
