const imagens = [
  {
    src: "./assets/carrossel/campo-lavinia.webp",
    legenda:
      "Campo da escolinha do Lavínia, em São Bernardo do Campo, onde minha relação com o futebol começou.",
  },
  {
    src: "./assets/carrossel/campeao-lavinia.jpg",
    legenda:
      "Meu primeiro título no futebol vestindo a camisa da escolinha do Lavínia.",
  },
  {
    src: "./assets/carrossel/capitacao-time-lavinia.jpg",
    legenda:
      "Assumindo a braçadeira de capitão no Lavínia, onde desenvolvi senso de liderança em campo.",
  },
  {
    src: "./assets/carrossel/campeao-bandeirantes.jpg",
    legenda:
      "Campeão da Copa Bandeirantes Sub-12 defendendo o Clube MESC.",
  },
  {
    src: "./assets/carrossel/copa-zico-01.jpg",
    legenda:
      "Conquista do meu primeiro título da Copa Zico Sub-13 pelo Clube MESC.",
  },
  {
    src: "./assets/carrossel/copa-zico-02.jpg",
    legenda:
      "Bicampeão da Copa Zico Sub-13 pelo Clube MESC, consolidando uma sequência de títulos na base.",
  },
  {
    src: "./assets/carrossel/maua01.jpg",
    legenda: "Estreia no Campeonato Paulista Sub-15 defendendo o Mauá FC.",
  },
  {
    src: "./assets/carrossel/maua02.jpg",
    legenda: "Meu primeiro clássico pelo Mauá: Mauá FC x Mauaense FC.",
  },
  {
    src: "./assets/carrossel/independente02.jpg",
    legenda:
      "Campeão da Copa São Bernardo Sub-18 em 2023 pelo Independente FC, um dos momentos mais marcantes da minha trajetória.",
  },
  {
    src: "./assets/carrossel/unidos01.jpg",
    legenda:
      "Em 2024, convidado pelo XI Unidos para disputar a Liga Municipal de Diadema.",
  },
  {
    src: "./assets/carrossel/unidos02.jpg",
    legenda:
      "Primeiro treino com o elenco do XI Unidos na preparação para a temporada.",
  },
];

const imgCarrossel = document.getElementById("carrossel-img");
const legenda = document.getElementById("legenda");

imgCarrossel.src = imagens[0].src;
legenda.innerText = imagens[0].legenda;

function carrossel() {
  if (imgCarrossel.classList.contains("saindo")) return;

  imgCarrossel.classList.add("saindo");

  // https://developer.mozilla.org/pt-BR/docs/Web/API/EventTarget/addEventListener
  // https://www.w3.org/TR/DOM-Level-2-Events/events.html#Events-EventListener

  imgCarrossel.addEventListener(
    "animationend",
    () => {
      let primeiroValor = imagens.shift();
      imagens.push(primeiroValor);

      imgCarrossel.src = imagens[0].src;
      legenda.innerText = imagens[0].legenda;
      imgCarrossel.classList.remove("saindo");
    },
    { once: true },
  );
}

setInterval(() => {
  carrossel();
}, 6000);
