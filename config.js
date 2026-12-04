// =====================================================
//  CONFIGURAÇÃO
//  1) Cole aqui o "firebaseConfig" do seu projeto Firebase
//     (Console do Firebase → Configurações do projeto → Seus apps → Web).
//     Esses dados NÃO são secretos: a proteção vem das regras do Firestore.
//  2) Ajuste os textos do curso.
// =====================================================

export const FIREBASE = {
  apiKey: "AIzaSyALwilBm3Ec7y0P706nQm7mjhlcHXFIIvg",
  authDomain: "area-membros-caverna.firebaseapp.com",
  projectId: "area-membros-caverna",
  storageBucket: "area-membros-caverna.firebasestorage.app",
  messagingSenderId: "306418738812",
  appId: "1:306418738812:web:4bd94826e10b5278848bf9",
};

export const CURSO = {
  nome: "Modo Caverna Concursos",
  // Texto do logo no menu lateral
  marca: "Modo Caverna",
  // Imagem do logo (ex.: "logo.png" enviado para o repositório). Vazio = ícone simples.
  logo: "https://modocavernaconcursos.com.br/logo.png",
  subtitulo: "Área de membros",
  lema: "É tempo ruim o tempo todo",
  // Link de suporte mostrado na tela de login (ou deixe "")
  suporte: "",
};
