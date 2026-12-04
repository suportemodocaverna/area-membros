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
  // Frase do dia no Início: troca automaticamente a cada dia, em sequência.
  // Edite, apague ou acrescente frases à vontade (uma por linha, entre aspas).
  frases: [
    "É tempo ruim o tempo todo. Estude assim mesmo.",
    "Disciplina é fazer o que precisa ser feito, mesmo sem vontade.",
    "A aprovação é construída nos dias em que ninguém está olhando.",
    "Uma aula hoje vale mais do que dez planejadas para amanhã.",
    "Constância vence talento que não aparece para estudar.",
    "Você não precisa de motivação. Precisa de rotina.",
    "Cada questão errada hoje é um ponto a mais na prova.",
    "O cansaço passa. A posse fica.",
    "Entre na caverna, desligue o mundo e faça o seu.",
    "Pequenos avanços diários viram grandes resultados.",
    "Quem revisa, lembra. Quem lembra, acerta.",
    "Seu concorrente está estudando agora. E você?",
    "Foco no processo: o resultado é consequência.",
    "Não espere o dia perfeito. Ele não vem.",
    "Mais um dia de luta é mais um dia mais perto da farda.",
    "Faça hoje o que o seu eu do futuro vai agradecer.",
    "Desistir não está no edital.",
    "A dor do estudo é menor que a dor do arrependimento.",
    "Sem desculpas. Só execução.",
    "Errar no treino para acertar na prova.",
    "O edital não espera. Siga em frente.",
    "Quem é constante no pouco chega longe.",
    "Seu nome no Diário Oficial começa com a aula de hoje.",
    "Silêncio, foco e repetição.",
    "A vaga é de quem não para.",
    "Um capítulo por vez, um dia de cada vez.",
    "Você já chegou até aqui. Não pare agora.",
    "Disciplina hoje, liberdade amanhã.",
    "Estude como se a prova fosse amanhã. Descanse como quem vai voltar.",
    "Ninguém vai estudar por você.",
    "Tempo ruim não é desculpa: é o cenário.",
  ],
};
