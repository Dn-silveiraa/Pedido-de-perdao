// helpers para mostrar telas
function show(id) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// início do fluxo
function aceitou() {
  show("tela2");
  startHearts();              // inicia corações
  addTemporaryShine(900);     // pequeno brilho
}

function naoAceitou() {
  show("tela3");
  stopHearts();
}

function querSurpresa() {
  show("tela4");
}

function naoQuerSurpresa() {
  // resposta divertida
  alert("Ahh amor, clica no SIM vai 😂💕");
}

function errado() {
  show("tela5");
  stopHearts();
}

function certo() {
  show("tela6");
  startHearts(20);            // mais corações celebrando
  addTemporaryShine(1200);
  // prepara a caixinha (fechada). O botão 'Abrir a caixinha' fará a animação.
  document.getElementById("surpriseBox").classList.remove("open");
  document.getElementById("boxMessage").classList.remove("show");
}

/* ---------- CORAÇÕES SUBINDO ---------- */
let heartsInterval = null;
const heartsContainer = document.getElementById("hearts");

function makeHeart() {
  const span = document.createElement("span");
  span.className = "heart";
  span.innerText = "💗";

  // posição inicial aleatória
  const left = Math.random() * 80 + 8; // stay inside container (8%..88%)
  span.style.left = left + "%";

  // tamanho e duração aleatória
  const size = (Math.random() * 10) + 14; // 14px a 24px
  span.style.fontSize = size + "px";

  const dur = (Math.random() * 2500) + 2600; // 2600ms a 5100ms
  span.style.animationDuration = dur + "ms";

  heartsContainer.appendChild(span);

  // remove depois que a animação acabar
  setTimeout(() => {
    span.remove();
  }, dur + 120);
}

/**
 * startHearts(countOrSpeed)
 * - se receber um número > 0: cria rapidamente corações (count vezes)
 * - se sem arg: cria a cada 450ms (loop)
 */
function startHearts(countOrSpeed) {
  stopHearts(); // limpa qualquer coisa ativa

  if (typeof countOrSpeed === "number" && countOrSpeed > 0) {
    // burst de corações
    for (let i=0;i<countOrSpeed;i++) {
      setTimeout(makeHeart, i * 120);
    }
    // uma pequena repetição para dar sensação mais viva
    setTimeout(() => {
      for (let i=0;i<6;i++) setTimeout(makeHeart, i * 100);
    }, 700);
  } else {
    // loop contínuo (evento: aceitou)
    heartsInterval = setInterval(makeHeart, 420);
  }
}

function stopHearts() {
  if (heartsInterval) {
    clearInterval(heartsInterval);
    heartsInterval = null;
  }
  // remove corações restantes
  document.querySelectorAll(".heart").forEach(h => h.remove());
}

/* ---------- EFEITO DE BRILHO ---------- */
function addTemporaryShine(duration = 1000) {
  const cont = document.getElementById("container");
  cont.classList.add("shine");
  setTimeout(() => cont.classList.remove("shine"), duration);
}

/* ---------- CAIXINHA SURPRESA (abrir/animar) ---------- */
function openBox() {
  const box = document.getElementById("surpriseBox");
  const msg = document.getElementById("boxMessage");

  // abrir: adiciona classe 'open' -> animação no CSS
  box.classList.add("open");

  // mostra mensagem depois de curtos milissegundos
  setTimeout(() => {
    msg.classList.add("show");
  }, 600);

  // adicionar mais corações e brilho final
  startHearts(18);
  addTemporaryShine(1400);
}