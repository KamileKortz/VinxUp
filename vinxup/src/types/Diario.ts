import { NivelAnsiedade } from './Ansiedade';

export type RespostaPergunta = {
  perguntaId: string;
  nivel: NivelAnsiedade;
  pontos: number;
};

// Nota de crença (0 a 100%) em um pensamento, dada pela criança.
export type RespostaNota = {
  notaId: string;
  valor: number;
};

// Frases que a criança completou na escrita guiada.
export type RespostaEscrita = {
  escritaId: string;
  campos: string[];
};

// Documento PRIVADO da criança: respostas específicas, sentimento e anotação.
// As regras do Firestore (firestore.rules) impedem o responsável de ler isto.
export type Diario = {
  id: string; // `${criancaId}_${atividadeId}`
  criancaId: string;
  atividadeId: string;
  respostas: RespostaPergunta[];
  notas?: RespostaNota[]; // ausente em diários antigos
  escritas?: RespostaEscrita[]; // ausente em diários antigos
  sentimento: number; // índice do emoji escolhido
  anotacao: string;
  criadoEm: number;
};
