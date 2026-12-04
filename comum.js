import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { FIREBASE, CURSO } from "./config.js";

export { FIREBASE, CURSO };
export const app = initializeApp(FIREBASE);
export const auth = getAuth(app);
auth.languageCode = "pt-BR"; // e-mails de senha em português
export const db = getFirestore(app);

export const chaveEmail = e => String(e || "").trim().toLowerCase();

export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Converte o link do vídeo em link de incorporação (embed)
export function embed(url) {
  url = String(url || "");
  let m;
  if ((m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/)))
    return "https://www.youtube-nocookie.com/embed/" + m[1] + "?rel=0";
  if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/)))
    return "https://player.vimeo.com/video/" + m[1] + (m[2] ? "?h=" + m[2] : "");
  if ((m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/)))
    return "https://drive.google.com/file/d/" + m[1] + "/preview";
  return url; // Panda Video e outros: use o link de embed da plataforma
}

// Mensagens de erro do Firebase em português
export function erroPt(e) {
  const c = e?.code || "";
  if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return "E-mail ou senha incorretos.";
  if (c.includes("api-key-not-valid")) return "Site ainda não configurado: preencha os dados do Firebase em config.js.";
  if (c.includes("invalid-email")) return "E-mail inválido.";
  if (c.includes("email-already-in-use")) return "Já existe uma conta com esse e-mail. Use \"Entrar\" ou \"Esqueci minha senha\".";
  if (c.includes("weak-password")) return "A senha precisa ter pelo menos 6 caracteres.";
  if (c.includes("too-many-requests")) return "Muitas tentativas. Aguarde alguns minutos e tente de novo.";
  if (c.includes("network")) return "Sem conexão. Verifique sua internet.";
  if (c.includes("permission-denied")) return "Sem permissão para esta ação.";
  return "Erro: " + (e?.message || c || e);
}

export function preencherMarca() {
  document.title = CURSO.nome + " · " + CURSO.subtitulo;
  document.querySelectorAll("[data-curso]").forEach(el => (el.textContent = CURSO[el.dataset.curso] || ""));
  document.querySelectorAll("[data-logo]").forEach(el => (el.innerHTML = logoHtml()));
}

// ---------- Ícones (traço) ----------
const ICONES = {
  inicio: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  aulas: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="m10 7 5 3-5 3z"/>',
  aula: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  admin: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  alunos: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  sair: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  sino: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  aviso: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
};

// Anel de progresso (0 a 100). Verde quando completo.
export function anel(pct, tam = 18) {
  const p = Math.max(0, Math.min(100, Math.round(pct || 0)));
  const r = 7, c = 2 * Math.PI * r, cheio = p >= 100;
  return `<svg class="anel${cheio ? " completo" : ""}" width="${tam}" height="${tam}" viewBox="0 0 18 18" role="img" aria-label="${p}% concluído">
    <title>${p}% concluído</title>
    <circle cx="9" cy="9" r="${r}" fill="none" stroke="var(--linha-2)" stroke-width="2.6"/>
    <circle cx="9" cy="9" r="${r}" fill="none" stroke="${cheio ? "var(--ok)" : "var(--vermelho)"}" stroke-width="2.6"
      stroke-dasharray="${(c * p / 100).toFixed(2)} ${c.toFixed(2)}" stroke-linecap="round" transform="rotate(-90 9 9)"/>
    ${cheio ? `<path d="m5.6 9.2 2.2 2.2 4.4-4.6" fill="none" stroke="var(--ok)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
  </svg>`;
}

// Converte Timestamp do Firestore (ou número/Date) em milissegundos
export const ms = t => !t ? 0 : typeof t === "number" ? t : t.toMillis ? t.toMillis() : t.seconds ? t.seconds * 1000 : new Date(t).getTime();
export const dataCurta = t => { const d = new Date(ms(t)); return isNaN(d) || !ms(t) ? "" : d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }); };
export const icone = (nome, cls = "ic") =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome] || ""}</svg>`;

export function logoHtml() {
  const img = CURSO.logo ? `<img src="${esc(CURSO.logo)}" alt="">` : `<span class="selo">▲</span>`;
  return `${img}<span>${esc(CURSO.marca || CURSO.nome)}</span>`;
}

// ---------- Estrutura: menu lateral + barra do topo ----------
// cursos: [{ id, nome, pct }]  ·  novidades: nº de avisos/aulas novas não vistas (sino)
export function montarShell({ ativo, ehAdmin, email, aoSair, cursos = [], novidades = 0, comAvisos = false }) {
  const itens = [
    { secao: "Estudo" },
    { id: "inicio", rotulo: "Início", icone: "inicio", href: "./#/" },
  ];
  if (comAvisos) itens.push({ id: "avisos", rotulo: "Avisos e novidades", icone: "aviso", href: "./#/avisos", badge: novidades });
  if (cursos.length) {
    itens.push({ secao: "Meus cursos" });
    cursos.forEach(c => itens.push({ id: "curso-" + c.id, rotulo: c.nome, icone: "aula", href: "./#/curso/" + encodeURIComponent(c.id), anel: c.pct }));
  }
  if (ehAdmin) itens.push(
    { secao: "Gestão" },
    { id: "admin-conteudo", rotulo: "Cursos e aulas", icone: "admin", href: "admin.html#conteudo" },
    { id: "admin-alunos", rotulo: "Alunos e acessos", icone: "alunos", href: "admin.html#alunos" },
    { id: "admin-avisos", rotulo: "Lançar avisos", icone: "aviso", href: "admin.html#avisos" },
  );
  const sb = document.getElementById("sidebar");
  sb.innerHTML =
    `<a class="logo" href="./#/">${logoHtml()}</a>` +
    itens.map(i => i.secao
      ? `<div class="menu-sec">${esc(i.secao)}</div>`
      : `<a class="menu-item${i.id === ativo ? " ativo" : ""}" data-id="${i.id}" href="${i.href}">${icone(i.icone)}<span class="menu-rot">${esc(i.rotulo)}</span>${
          i.badge ? `<span class="badge" data-badge>${i.badge}</span>` : ""}${i.anel != null ? anel(i.anel) : ""}</a>`).join("") +
    `<div class="menu-rodape"><button class="menu-item" id="btnSair">${icone("sair")}Sair</button></div>`;
  document.getElementById("btnSair").onclick = aoSair;

  const topo = document.getElementById("topo");
  topo.innerHTML =
    `<button class="btn-menu" id="btnMenu" aria-label="Abrir menu">${icone("menu")}</button>
     <div class="migalha" id="migalha"></div>
     <div class="topo-dir">
       ${comAvisos ? `<a class="sino" href="./#/avisos" title="Avisos e novidades" aria-label="Avisos e novidades">${icone("sino")}${novidades ? `<span class="badge" data-badge>${novidades}</span>` : ""}</a>` : ""}
       <span class="chip-usuario">${icone("usuario")}<b>${esc(email)}</b></span></div>`;
  const app = document.querySelector(".app");
  document.getElementById("btnMenu").onclick = () => app.classList.toggle("menu-aberto");
  document.querySelector(".cortina").onclick = () => app.classList.remove("menu-aberto");
  sb.addEventListener("click", e => { if (e.target.closest("a")) app.classList.remove("menu-aberto"); });
}

// Zera o contador do sino e do menu (depois que o aluno abre os avisos)
export function limparBadges() { document.querySelectorAll("[data-badge]").forEach(b => b.remove()); }

export function marcarAtivo(id, rotulo, nomeIcone) {
  document.querySelectorAll("#sidebar .menu-item[data-id]").forEach(a => a.classList.toggle("ativo", a.dataset.id === id));
  const m = document.getElementById("migalha");
  if (m) m.innerHTML = icone(nomeIcone || id) + esc(rotulo);
}
