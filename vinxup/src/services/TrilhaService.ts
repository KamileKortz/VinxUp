import {
  Atividade,
  ItemClassificar,
  OpcaoEscolha,
  Passo,
  Trilha,
} from '../types/Atividade';

// ---------------------------------------------------------------------------
// Conteúdo da trilha. Fica aqui (e não no Firestore) por enquanto: o protótipo
// terá uma única trilha completa, com tema escolar. Como as telas só chamam as
// funções deste service, mover o conteúdo para o Firestore depois não exige
// mexer nas telas.
//
// {amigo} é trocado pelo nome que a criança deu ao personagem Amigo. Os textos
// evitam adjetivos de gênero porque o Amigo é personalizável.
//
// Estrutura de cada atividade (módulo): cena -> sentimento (pontuado) ->
// pensamento automático (pontuado) -> atividade "detetive" -> pensamento
// alternativo -> desfecho (nem sempre positivo) -> pensamento compensatório.
// O check-in final (emoji + anotação) é a etapa "fechamento" da TelaAtividade.
//
// Base: GREENBERGER, D.; PADESKY, C. A. A mente vencendo o humor, 2. ed.
// (cap. 7 pensamentos automáticos, cap. 8 evidências, cap. 9 pensamento
// alternativo/compensatório). "Fato x palpite" e "detetive de pensamentos" são
// analogias infantis, não termos do livro.
//
// O texto abaixo deve ser revisado com a orientadora/psicóloga antes do uso
// com crianças.
// ---------------------------------------------------------------------------

function narrativa(texto: string): Passo {
  return { tipo: 'narrativa', texto };
}

// Pergunta pontuada: as 4 respostas seguem a ordem dos níveis
// (nenhum, leve, moderado, extremo).
function pergunta(
  id: string,
  texto: string,
  respostas: [string, string, string, string]
): Passo {
  return {
    tipo: 'pergunta',
    id,
    texto,
    opcoes: [
      { nivel: 'nenhum', texto: respostas[0] },
      { nivel: 'leve', texto: respostas[1] },
      { nivel: 'moderado', texto: respostas[2] },
      { nivel: 'extremo', texto: respostas[3] },
    ],
  };
}

function certa(texto: string, feedback: string): OpcaoEscolha {
  return { texto, correta: true, feedback };
}

function errada(texto: string, feedback: string): OpcaoEscolha {
  return { texto, correta: false, feedback };
}

function escolha(id: string, texto: string, opcoes: OpcaoEscolha[]): Passo {
  return { tipo: 'escolha', id, texto, opcoes };
}

function item(texto: string, categoria: number, feedback: string): ItemClassificar {
  return { texto, categoria, feedback };
}

function classificar(
  id: string,
  texto: string,
  categorias: string[],
  itens: ItemClassificar[]
): Passo {
  return { tipo: 'classificar', id, texto, categorias, itens };
}

function nota(id: string, texto: string): Passo {
  return { tipo: 'nota', id, texto };
}

function escrita(
  id: string,
  texto: string,
  campos: { prefixo: string; exemplo: string }[]
): Passo {
  return { tipo: 'escrita', id, texto, campos };
}

export const TRILHA_ESCOLAR_ID = 'escola';

const TRILHAS: Trilha[] = [
  {
    id: TRILHA_ESCOLAR_ID,
    titulo: 'Na escola',
    atividades: [
      // ------------------------------------------------------------------
      // Módulo 1 - O corredor (★☆☆) desfecho BOM
      // Foco: situação -> pensamento -> sentimento; fato x palpite.
      // ------------------------------------------------------------------
      {
        id: 'escola-1',
        ordem: 1,
        titulo: 'O corredor',
        passos: [
          narrativa('Oi! Eu sou o Lavi, e hoje vamos acompanhar {amigo}. Era segunda-feira de manhã. {amigo} entrou na escola e, no fim do corredor, viu um colega da turma vindo na sua direção. Dava para dizer “bom dia”.'),
          narrativa('Mas, bem nessa hora, {amigo} sentiu algo no corpo...'),
          pergunta('p1', 'Como {amigo} se sentiu ao ver o colega?', [
            'Tranquilidade. É só um bom dia.',
            'Um friozinho leve na barriga, mas dá para lidar.',
            'Bastante ansiedade: coração acelerado e mãos suadas.',
            'Muita ansiedade: vontade de fugir ou fingir que não viu.',
          ]),
          narrativa('Qualquer uma dessas respostas é possível. O corpo avisa quando algo parece importante!'),
          pergunta('p2', 'Antes de sentir isso, um pensamento passou rapidinho pela cabeça de {amigo}. Qual combina mais com {amigo}... ou com você?', [
            'É só um bom dia. Vou falar.',
            'Será que eu falo? Acho que sim, mas fico sem jeito.',
            'E se a pessoa não responder? Vai ser vergonhoso.',
            'Se eu falar, vão me ignorar e achar que tem algo errado comigo. Melhor fingir que não vi.',
          ]),
          narrativa('Esses são pensamentos automáticos: aparecem sozinhos, sem pedir licença. Eles parecem fatos, mas muitas vezes são palpites do cérebro.'),
          classificar(
            'd1',
            'Hora de ser detetive de pensamentos! O que é fato e o que é palpite?',
            ['Fato', 'Palpite'],
            [
              item('O colega está a poucos passos de {amigo}.', 0, 'Isso é fato! Dá para filmar com uma câmera.'),
              item('O coração de {amigo} está acelerado.', 0, 'Fato também. É o corpo avisando.'),
              item('Ele vai me ignorar.', 1, 'Palpite! Ainda não aconteceu, é só uma previsão.'),
              item('Ele vai achar que eu incomodo.', 1, 'Palpite! {amigo} não consegue ler a mente do colega.'),
            ]
          ),
          escolha('e1', 'Qual pensamento ajuda {amigo} a se sentir mais firme e ainda é realista?', [
            errada('Ele vai adorar o meu bom dia, com certeza!', 'Bonito, mas também é palpite. E se não for assim?'),
            errada('Melhor nem tentar.', 'Evitar alivia na hora, mas {amigo} nunca descobriria como seria.'),
            certa('Não sei como ele vai reagir, mas um bom dia é simples e a maioria das pessoas responde.', 'Esse é um pensamento alternativo: honesto e justo, sem exagerar para o bem nem para o mal.'),
          ]),
          narrativa('{amigo} respirou fundo e disse “bom dia”. O colega sorriu e respondeu “e aí!”. Foi rápido, e cada um seguiu o seu caminho.'),
          narrativa('Repare: o pensamento “ele vai me ignorar” parecia 100% verdade... e não era. E mesmo que ele tivesse ignorado, {amigo} ainda teria um dia inteiro pela frente.'),
          narrativa('💡 Dica do Lavi: situação, pensamento e sentimento andam juntos. Se o pensamento muda, o sentimento também pode mudar.'),
        ],
      },

      // ------------------------------------------------------------------
      // Módulo 2 - A dúvida (★★☆) desfecho MISTO
      // Foco: buscar evidências a favor e contra (cap. 8).
      // ------------------------------------------------------------------
      {
        id: 'escola-2',
        ordem: 2,
        titulo: 'A dúvida',
        passos: [
          narrativa('Aula de matemática. O professor explicou frações, mas {amigo} não entendeu o último passo. O professor pergunta: “Alguma dúvida?”. A sala fica em silêncio. {amigo} poderia levantar a mão.'),
          pergunta('p1', 'Como {amigo} se sentiu naquele silêncio?', [
            'Calma. Dúvida é dúvida.',
            'Um pouco de nervosismo, mas dá para perguntar.',
            'Ansiedade: o rosto esquenta e a mão fica pesada.',
            'Muita ansiedade: só quer que a aula acabe logo.',
          ]),
          pergunta('p2', 'O que passou pela cabeça de {amigo}? Escolha o pensamento que mais combina com {amigo}... ou com você.', [
            'Vou perguntar, é para isso que o professor está aqui.',
            'Talvez eu pergunte depois da aula.',
            'Parece que todo mundo entendeu, menos eu.',
            'Vão achar minha pergunta boba e rir de mim. Melhor ficar em silêncio.',
          ]),
          narrativa('O medo de {amigo} é que riam. Vamos investigar se isso é fato ou palpite, procurando pistas a favor e contra o pensamento.'),
          classificar(
            'd1',
            'Pensamento investigado: “Vão rir da minha pergunta.” Onde cada pista se encaixa?',
            ['A favor', 'Contra', 'Não é evidência'],
            [
              item('Uma vez, um colega riu quando outro errou.', 0, 'Aconteceu, então vale anotar. Mas foi uma vez só.'),
              item('Ontem outro colega perguntou e o professor explicou com calma.', 1, 'Boa pista contra o pensamento!'),
              item('O professor sempre diz “podem perguntar”.', 1, 'Mais uma pista contra.'),
              item('Duas pessoas lá atrás também estão com cara de confusas.', 1, 'Pode ser que mais gente tenha a mesma dúvida. Pista contra!'),
              item('Eu sinto que vão rir.', 2, 'Sentir não é o mesmo que ter prova. Evidência é algo que dá para ver ou ouvir.'),
              item('Ninguém nessa turma é mal-educado.', 2, 'Cuidado com “ninguém” e “sempre”: evidência precisa ser um fato verdadeiro, não um exagero.'),
            ]
          ),
          escolha('e1', 'Com as pistas na mão, qual pensamento é mais justo?', [
            errada('Todo mundo vai achar minha pergunta genial.', 'Também é bola de cristal. Pensar só o lado bom ajuda tão pouco quanto pensar só o lado ruim.'),
            certa('Alguém pode até rir, mas o professor costuma explicar com calma e talvez outros tenham a mesma dúvida.', 'Esse pensamento junta o que pode dar errado e o que também é verdade.'),
            errada('Não vou perguntar. Eu me viro depois.', 'Ficar sem perguntar alivia agora, mas a dúvida continua.'),
          ]),
          narrativa('{amigo} levantou a mão. O professor explicou de novo e agradeceu a pergunta. No fundo da sala, um colega deu uma risadinha. Mas uma colega ao lado sussurrou: “Eu também não tinha entendido.”'),
          narrativa('Repare: aconteceu uma coisa chata e também aconteceram duas coisas boas. O cérebro adora guardar só a risadinha. Pensar de forma justa é olhar para as duas coisas.'),
          narrativa('💡 Dica do Lavi: pensamentos são hipóteses. Detetives de pensamentos procuram pistas antes de concluir.'),
        ],
      },

      // ------------------------------------------------------------------
      // Módulo 3 - O recreio (★★☆) desfecho RUIM
      // Foco: pensamento compensatório quando dá errado (cap. 9).
      // ------------------------------------------------------------------
      {
        id: 'escola-3',
        ordem: 3,
        titulo: 'O recreio',
        passos: [
          narrativa('Hora do recreio. {amigo} está com a bandeja na mão e olha para as mesas. Numa delas, três colegas da turma, com um lugar vago na ponta. {amigo} poderia perguntar: “Posso sentar aqui?”.'),
          pergunta('p1', 'Como {amigo} se sentiu olhando para aquela mesa?', [
            'Tranquilidade. É só uma mesa.',
            'Uma insegurança leve, mas vai em frente.',
            'Ansiedade: fica parado com a bandeja, sem saber o que fazer.',
            'Muita ansiedade: vontade de sentar num canto onde ninguém veja.',
          ]),
          pergunta('p2', 'Qual pensamento passou pela cabeça de {amigo}?', [
            'Vou perguntar. O pior que pode acontecer é eles dizerem que não.',
            'Tomara que me deixem sentar.',
            'Eles vão achar estranho eu chegar do nada.',
            'Eles não gostam de mim. Ninguém quer ficar comigo, e sempre vai ser assim.',
          ]),
          narrativa('Uma pergunta que ajuda: o que esse pensamento significa sobre o que os colegas pensam de {amigo}? Vamos procurar pistas.'),
          classificar(
            'd1',
            'Pensamento investigado: “Eles não gostam de mim.”',
            ['A favor', 'Contra'],
            [
              item('Hoje ninguém me chamou para sentar.', 0, 'É um fato, mas pode ser que ninguém tenha pensado nisso. Não prova que não gostam.'),
              item('Semana passada, um deles me emprestou uma borracha.', 1, 'Pista contra o pensamento!'),
              item('No trabalho em grupo, a gente conversou numa boa.', 1, 'Mais uma pista contra!'),
            ]
          ),
          escolha('e1', 'Qual pensamento alternativo é mais justo?', [
            certa('Não sei se vão dizer sim. Já conversamos antes numa boa, então vale tentar.', 'Reconhece a incerteza e usa os fatos.'),
            errada('Eles vão me receber de braços abertos.', 'Bola de cristal otimista. E se não for assim?'),
            errada('Se eu não for, ninguém vai me rejeitar.', 'Isso protege agora, mas confirma o medo.'),
          ]),
          narrativa('{amigo} perguntou. Um dos colegas respondeu: “Aqui tá reservado.” {amigo} sentiu um aperto no peito e foi sentar em outra mesa.'),
          narrativa('Dessa vez, não deu. E tudo bem sentir chateação: isso mostra que {amigo} se importou.'),
          escolha('e2', 'O que {amigo} pode pensar agora?', [
            errada('Ninguém gosta de mim. Nunca mais vou tentar.', 'É uma conclusão gigante para um evento pequeno.'),
            errada('Foi ótimo, nem liguei.', 'Fingir que não sentiu deixa o sentimento sem cuidado.'),
            certa('Dessa vez não deu e isso machuca um pouco, e era só uma mesa, em um dia. Posso tentar de novo outro dia.', 'Esse é um pensamento compensatório: junta o que doeu e o que continua verdadeiro, usando o “e”.'),
          ]),
          escolha('e3', 'E o que {amigo} pode fazer agora? (Há mais de uma boa resposta.)', [
            certa('Almoçar com calma e tentar de novo outro dia.', 'Tentar de novo ensina o cérebro que um “não” não é o fim.'),
            errada('Passar a evitar o recreio.', 'Evitar alivia agora, mas aumenta o medo no futuro.'),
            certa('Chamar um colega com quem já conversou para sentar junto amanhã.', 'Começar por quem já é mais conhecido é um ótimo primeiro passo.'),
          ]),
          narrativa('💡 Dica do Lavi: quando algo dá errado, o pensamento compensatório junta o que doeu e o que continua verdadeiro, usando a palavra “E”.'),
        ],
      },

      // ------------------------------------------------------------------
      // Módulo 4 - A resposta errada (★★★) desfecho NEUTRO
      // Foco: tratar-se como trataria um amigo; não se culpar demais.
      // ------------------------------------------------------------------
      {
        id: 'escola-4',
        ordem: 4,
        titulo: 'A resposta errada',
        passos: [
          narrativa('O professor pede que {amigo} responda uma questão em voz alta. {amigo} responde... e erra. Alguém na sala solta um “uhhh”.'),
          pergunta('p1', 'Como {amigo} se sentiu naquele momento?', [
            'Tranquilidade. Errar faz parte.',
            'Um pouquinho de vergonha que passa rápido.',
            'Vergonha: o rosto esquenta e o olhar vai para o chão.',
            'Muita ansiedade e vergonha: vontade de sumir da sala.',
          ]),
          pergunta('p2', 'Qual pensamento passou pela cabeça de {amigo}?', [
            'Errei. Vou ouvir a explicação.',
            'Que chato... espero que passe logo.',
            'Todo mundo viu e vai lembrar disso.',
            'Eu sempre estrago tudo. Não sirvo para nada.',
          ]),
          narrativa('Agora vamos fazer diferente: imagine que um amigo seu errou a resposta e pensou “eu não sirvo para nada”.'),
          escolha('e1', 'O que você diria para esse amigo?', [
            errada('É mesmo, foi um fracasso.', 'Nem um amigo falaria assim. Ele merece mais gentileza.'),
            errada('Nem foi nada, para de drama.', 'Dizer que não importa também não acolhe o que ele sente.'),
            certa('Todo mundo erra. Uma resposta errada não diz quem você é.', 'Isso! Agora vamos dizer a mesma coisa para {amigo}.'),
          ]),
          escolha('e2', 'Pergunta bônus: daqui a cinco anos, {amigo} ainda vai lembrar desse momento?', [
            errada('Sim, muito. Vai ser lembrado para sempre.', 'Parece que sim agora, mas o cérebro costuma guardar bem pouco de momentos assim.'),
            certa('Talvez um pouco, como algo bem pequeno.', 'Provável. O tempo muda o tamanho das coisas.'),
            certa('Provavelmente não.', 'Muito provável! Quase ninguém lembra de uma resposta errada em aula.'),
          ]),
          escolha('e3', 'Qual pensamento alternativo é mais justo com {amigo}?', [
            errada('Nunca mais respondo em voz alta.', 'Isso aumenta o medo, em vez de diminuir.'),
            certa('Errei uma questão. Isso acontece com todo mundo, e já acertei outras vezes.', 'Reconhece o erro sem exagerar e lembra do que {amigo} já fez bem.'),
            errada('Eu nunca erro, aquilo foi só azar.', 'Também não é o que aconteceu. Errar é normal.'),
          ]),
          narrativa('O professor disse: “Quase! Alguém ajuda?”. A aula seguiu em menos de um minuto. Ninguém comentou nada depois. Mas o rosto de {amigo} ficou quente por um tempinho.'),
          narrativa('Às vezes os fatos ficam calmos, mas o corpo ainda leva alguns minutos para acompanhar. Isso é normal e passa.'),
          escolha('e4', 'Qual frase completa o pensamento compensatório?', [
            errada('Eu errei e agora todos me acham péssimo.', 'Esse “e” só junta coisas ruins, e nenhuma delas foi um fato.'),
            errada('Eu não errei.', 'Os fatos mostram que {amigo} errou, e isso é só parte da história.'),
            certa('Eu errei e a aula continuou normalmente.', 'Isso mesmo! Os dois são verdade.'),
          ]),
          narrativa('💡 Dica do Lavi: trate-se como você trataria alguém de quem gosta.'),
        ],
      },

      // ------------------------------------------------------------------
      // Módulo 5 - O seminário (★★★) desfecho MISTO
      // Foco: pior / melhor / mais provável e nota de crença 0-100%.
      // ------------------------------------------------------------------
      {
        id: 'escola-5',
        ordem: 5,
        titulo: 'O seminário',
        passos: [
          narrativa('Na semana que vem, {amigo} vai apresentar um trabalho de ciências: 3 minutos em pé, na frente da turma. Hoje à noite, ensaiando no quarto, a barriga começa a doer.'),
          pergunta('p1', 'Como {amigo} se sentiu ao pensar na apresentação?', [
            'Tranquilidade. Está com tudo estudado.',
            'Nervosismo leve, parecido com o de antes de um jogo.',
            'Ansiedade: o coração acelera só de imaginar.',
            'Muita ansiedade: pensa em fingir que está doente no dia.',
          ]),
          pergunta('p2', 'Qual pensamento passou pela cabeça de {amigo}?', [
            'Vou apresentar o que estudei.',
            'Vou ficar com nervosismo, mas é normal.',
            'Se eu esquecer alguma parte, vai ser constrangedor.',
            'Vou travar, todo mundo vai rir e vou ficar com essa fama para sempre.',
          ]),
          nota('n1', 'De 0 a 100%, o quanto {amigo} acredita em “vou travar e todo mundo vai rir”?'),
          classificar(
            'd1',
            'Vamos pensar nas três possibilidades: a pior, a melhor e a mais provável.',
            ['Pior', 'Melhor', 'Mais provável'],
            [
              item('Travo completamente e todos riem.', 0, 'Essa é a pior possibilidade. Possível, mas bem pouco provável.'),
              item('Tudo sai perfeito, sem nenhum nervosismo.', 1, 'Essa é a melhor possibilidade. Também é rara.'),
              item('Fico com nervosismo no começo, esqueço uma parte, mas termino.', 2, 'Essa costuma ser a mais provável! O pior e o melhor são os extremos; o que acontece de verdade fica no meio.'),
            ]
          ),
          escolha('e1', 'Qual pensamento alternativo é mais justo com {amigo}?', [
            errada('Vou arrasar e não vou sentir nada de nervosismo.', 'É o melhor cenário, mas não é garantido. Pode doer se não for assim.'),
            errada('Vou pedir para o grupo falar por mim.', 'Isso foge do desafio e deixa {amigo} sem descobrir que consegue.'),
            certa('Posso ficar com nervosismo e até travar um pouco, mas estudei e consigo continuar.', 'Reconhece o medo e também a força de {amigo}.'),
          ]),
          narrativa('No meio da apresentação, {amigo} travou por uns segundos. Olhou para a folha, respirou e continuou. E terminou. Um colega bocejou no fundo. O professor disse: “O conteúdo está ótimo. Só fale um pouco mais alto da próxima vez.”'),
          narrativa('Repare: o palpite acertou em parte. {amigo} travou um pouco. Mas “todo mundo vai rir” não aconteceu.'),
          nota('n2', 'De 0 a 100%, o quanto {amigo} acredita agora em “vou travar e todo mundo vai rir”?'),
          escolha('e2', 'Qual frase completa o pensamento compensatório?', [
            errada('Travei, então a apresentação foi um desastre.', 'Os fatos não mostram isso: {amigo} terminou e o professor elogiou o conteúdo.'),
            certa('Travei um pouco e consegui terminar a apresentação.', 'Isso! Reconhece o que foi difícil e o que deu certo.'),
            errada('Não travei nada, foi tudo perfeito.', 'Os fatos mostram que travou um pouco, e isso foi superado.'),
          ]),
          narrativa('💡 Dica do Lavi: nem todo medo é totalmente falso. O pensamento compensatório reconhece a parte que aconteceu e a parte que não aconteceu.'),
        ],
      },

      // ------------------------------------------------------------------
      // Módulo 6 - O convite (★★★) desfecho EM ABERTO
      // Foco: modelo de 5 partes sozinho(a) e suportar a incerteza.
      // ------------------------------------------------------------------
      {
        id: 'escola-6',
        ordem: 6,
        titulo: 'O convite',
        passos: [
          narrativa('Chegou um trabalho em dupla de geografia. Tem um colega de quem {amigo} gosta, mas com quem conversou pouco. Quando o professor diz “formem as duplas”, {amigo} poderia chamá-lo.'),
          pergunta('p1', 'Como {amigo} se sentiu naquela hora?', [
            'Tranquilidade. Vai lá e chama.',
            'Um leve frio na barriga.',
            'Ansiedade: as mãos suam e o olhar foge.',
            'Muita ansiedade: espera alguém chamar primeiro.',
          ]),
          pergunta('p2', 'Qual pensamento passou pela cabeça de {amigo}?', [
            'Vou chamar. O pior é ele já ter dupla.',
            'Será que ele aceita? Vale tentar.',
            'E se ele achar que eu estou forçando amizade?',
            'Ele vai recusar e vai ficar sabendo que ninguém quer ser minha dupla.',
          ]),
          classificar(
            'd1',
            'Montando o quebra-cabeça: onde cada peça se encaixa nessa história?',
            ['Situação', 'Pensamento', 'Sentimento', 'Corpo', 'Comportamento'],
            [
              item('O professor mandou formar as duplas.', 0, 'Situação: o que aconteceu ao redor.'),
              item('Ele vai recusar.', 1, 'Pensamento: o que passa pela cabeça.'),
              item('Ansiedade.', 2, 'Sentimento: a emoção.'),
              item('Mãos suadas e coração acelerado.', 3, 'Corpo: o que o corpo sente.'),
              item('Esperar alguém chamar primeiro.', 4, 'Comportamento: o que {amigo} faz.'),
            ]
          ),
          narrativa('Tudo isso está ligado. Se mudarmos uma parte, as outras também podem mudar. Vamos tentar mudar o pensamento!'),
          escrita('t1', 'Complete as frases com um pensamento mais justo para {amigo}:', [
            { prefixo: 'Pode ser que', exemplo: 'ele já tenha dupla' },
            { prefixo: 'mas também pode ser que', exemplo: 'ele queira trabalhar comigo' },
          ]),
          narrativa('{amigo} respirou e chamou o colega. Ele respondeu: “Vou ver e te falo.” Nesse instante, o sinal tocou. {amigo} ainda não sabe a resposta.'),
          narrativa('Às vezes a história não termina rápido. Dá desconforto ficar sem saber. O que {amigo} controlava era chamar, e isso foi corajoso.'),
          escolha('e1', 'O que {amigo} pode pensar enquanto espera?', [
            errada('Ele nem respondeu direito, com certeza não quer.', 'Isso é um palpite triste. {amigo} ainda não sabe.'),
            errada('Vai aceitar, claro!', 'Também é palpite, só que mais animado. A resposta ainda não chegou.'),
            certa('Ainda não sei a resposta, e eu fiz a minha parte. Posso esperar e ver.', 'Isso! Aceita a incerteza e reconhece o que {amigo} fez.'),
          ]),
          narrativa('Você completou a trilha da escola! 🏅 Lembre: situação, pensamento e sentimento andam juntos. Pensamentos são hipóteses, e você pode ser detetive: trocar palpites por pistas e juntar o que foi bom e o que foi difícil.'),
        ],
      },
    ],
  },
];

export function listarTrilhas(): Trilha[] {
  return TRILHAS;
}

export function listarAtividades(trilhaId: string = TRILHA_ESCOLAR_ID): Atividade[] {
  const trilha = TRILHAS.find((t) => t.id === trilhaId);
  return trilha ? trilha.atividades : [];
}

export function buscarAtividadePorId(id: string): Atividade | undefined {
  for (const trilha of TRILHAS) {
    const encontrada = trilha.atividades.find((a) => a.id === id);
    if (encontrada) return encontrada;
  }
  return undefined;
}

// Troca {amigo} pelo nome do personagem.
export function personalizarTexto(texto: string, nomeAmigo: string): string {
  return texto.replace(/\{amigo\}/g, nomeAmigo);
}
