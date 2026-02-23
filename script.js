const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");
const btnAqui = document.getElementById("btnAqui");
const contador = document.getElementById("contador");
const videoContainer = document.getElementById("videoContainer");
const video = document.getElementById("videoRomantico");
const suspenseTexto = document.getElementById("suspenseTexto");

let etapas = ["3", "2", "1", "quase lá", "e agora"];
let cliqueAtual = 0;

btnSim.addEventListener("click", () => {

  if (cliqueAtual < etapas.length) {
    contador.innerText = etapas[cliqueAtual];
    cliqueAtual++;
  } else {
    btnSim.style.display = "none";
    btnNao.style.display = "none";
    contador.innerText = "";
    btnAqui.style.display = "inline-block";
  }

});

btnAqui.addEventListener("click", () => {

  suspenseTexto.style.display = "block";

  setTimeout(() => {
    suspenseTexto.style.display = "none";
    videoContainer.classList.add("ativo");
    video.play(); // vídeo inicia automaticamente
  }, 3500);

});