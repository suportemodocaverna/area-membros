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
  if (c.includes("too-many-requests")) return "Muitas tentativas. Aguarde alguns minutos e tente de novo.";
  if (c.includes("network")) return "Sem conexão. Verifique sua internet.";
  if (c.includes("permission-denied")) return "Sem permissão para esta ação.";
  return "Erro: " + (e?.message || c || e);
}

export function preencherMarca() {
  document.title = CURSO.nome + " · " + CURSO.subtitulo;
  document.querySelectorAll("[data-curso]").forEach(el => (el.textContent = CURSO[el.dataset.curso] || ""));
}
