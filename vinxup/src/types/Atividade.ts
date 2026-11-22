import { NivelAnsiedade } from './Ansiedade';

// Os passos de uma atividade são exibidos em sequência (como as etapas de uma
// lição do Duolingo). Só os passos do tipo "pergunta" entram na pontuação de
// ansiedade; os demais (escolha, classificar, nota, escrita) são atividades
// psicoeducativas de pensamento alternativo e não são pontuados.

export type PassoNarrativa = {
  tipo: 'narrativa';
  texto: string;
};

export type OpcaoPergunta = {
  nivel: NivelAnsiedade;
  texto: string;
};

// Pergunta reflexiva pontuada: 4 respostas, uma por nível de ansiedade.
// Se "opcoes" não for informado, usa os rótulos padrão de OPCOES_RESPOSTA.
export type PassoPergunta = {
  tipo: 'pergunta';
  id: string;
  texto: string;
  opcoes?: OpcaoPergunta[];
};

export type OpcaoEscolha = {
  texto: string;
  correta: boolean;
  feedback: string;
};

// Escolha com feedback do Lavi. A criança pode trocar de resposta, e só avança
// depois de escolher uma opção correta (pode haver mais de uma).
export type PassoEscolha = {
  tipo: 'escolha';
  id: string;
  texto: string;
  opcoes: OpcaoEscolha[];
};

export type ItemClassificar = {
  texto: string;
  categoria: number; // índice em "categorias"
  feedback: string;
};

// Cada item deve ser colocado na categoria certa (ex.: fato x palpite).
export type PassoClassificar = {
  tipo: 'classificar';
  id: string;
  texto: string;
  categorias: string[];
  itens: ItemClassificar[];
};

// Nota de crença de 0 a 100% em um pensamento (Registro de Pensamentos).
export type PassoNota = {
  tipo: 'nota';
  id: string;
  texto: string;
};

// Escrita guiada: a criança completa frases.
export type PassoEscrita = {
  tipo: 'escrita';
  id: string;
  texto: string;
  campos: { prefixo: string; exemplo: string }[];
};

export type Passo =
  | PassoNarrativa
  | PassoPergunta
  | PassoEscolha
  | PassoClassificar
  | PassoNota
  | PassoEscrita;

export type Atividade = {
  id: string;
  ordem: number;
  titulo: string;
  passos: Passo[];
};

export type Trilha = {
  id: string;
  titulo: string;
  atividades: Atividade[];
};
