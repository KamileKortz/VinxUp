# Arquitetura do VinxUp

Descrição da arquitetura do protótipo, feita a partir do código em `vinxup/`.

## 1. Tecnologias

| Camada | Tecnologia |
| --- | --- |
| Aplicativo | React Native 0.81 com Expo SDK 54 |
| Linguagem | TypeScript |
| Navegação | Expo Router (rotas pela estrutura de arquivos) |
| Autenticação | Firebase Authentication (e-mail e senha) |
| Banco de dados | Cloud Firestore (NoSQL: coleções e documentos) |
| Sessão no app nativo | AsyncStorage (persistência do login) |

## 2. Organização do código

```text
vinxup/
├── app/                 # só rotas: cada arquivo aponta para uma tela
└── src/
    ├── telas/           # uma tela por arquivo (Login, Trilha, Atividade, Painel...)
    ├── componentes/     # BalaoLontra, BarraNavegacao, AlertaAnsiedade, ...
    ├── services/        # acesso a dados (Firebase) e conteúdo da trilha
    ├── types/           # tipos TypeScript (Usuario, Vinculo, Progresso, Diario...)
    └── utils/           # pontuação de ansiedade, datas, tema (cores)
```

Regra de dependência: **telas → services → Firebase**. As telas não falam direto com o
banco (exceto o login e o cadastro, que chamam o Firebase Authentication). O conteúdo da trilha
fica em `TrilhaService.ts`, e não no Firestore, nesta etapa; como as telas só chamam o service,
mover o conteúdo para o banco depois não exige mexer nelas.

```mermaid
flowchart LR
    T[Telas] --> S[Services]
    T --> C[Componentes]
    T --> U[Utils: pontuação, datas, tema]
    S --> FA[Firebase Authentication]
    S --> FS[(Cloud Firestore)]
    S --> TR[Conteúdo da trilha - local]
```

## 3. Modelo de dados (Cloud Firestore)

| Coleção | Id do documento | Conteúdo | Quem lê |
| --- | --- | --- | --- |
| `usuarios` | uid do Firebase Auth | nome, e-mail, data de nascimento, tipo (`responsavel` ou `crianca`); só criança: `codigoVinculo` e `criadoPor` | o próprio usuário |
| `codigosVinculo` | código de 6 caracteres | `criancaId`, `criancaNome` | consulta pelo código exato |
| `vinculos` | `responsavelId_criancaId` | ids e nomes do par, código usado, data | responsável e criança do par |
| `progressos` | `criancaId_atividadeId` | status (`em_andamento`/`concluida`), datas, pontuação, pontuação máxima, nível, alerta | criança e responsáveis vinculados |
| `diarios` | `criancaId_atividadeId` | respostas das perguntas, notas, frases escritas, sentimento, anotação | **somente a criança** |
| `amigos` | id da criança | nome, gênero, espécie e cor do personagem Amigo | **somente a criança** |
| `acessos` | id da criança | data e hora do último acesso | criança e responsáveis vinculados |

Decisões de projeto:

- **Privacidade por separação de dados:** o que o responsável pode ver (`progressos`, `acessos`)
  fica em documentos diferentes do que é privado da criança (`diarios`, `amigos`).
- **Ids determinísticos** (`responsavelId_criancaId`, `criancaId_atividadeId`): o mesmo par nunca
  gera dois documentos, e as regras de segurança checam o vínculo só pelo caminho do documento.
- **Vínculo N para N:** um responsável pode ter várias crianças, e uma criança pode ter vários
  responsáveis (um documento em `vinculos` por par).

## 4. Fluxos principais

### 4.1 Sessão e navegação inicial

1. `app/_layout.tsx` espera o Firebase Authentication responder se há sessão salva.
2. A tela de carregamento fica visível por 2,5 s.
3. Com sessão: responsável vai para `/painel` e criança para `/trilha`. Sem sessão: `/login`.

### 4.2 Cadastro e vínculo

```mermaid
sequenceDiagram
    participant R as Responsável
    participant A as App
    participant FA as Firebase Auth
    participant FS as Firestore
    R->>A: Cadastrar criança (nome, e-mail, nascimento, senha)
    A->>FA: cria conta da criança (instância secundária)
    A->>FS: grava usuarios e codigosVinculo
    A->>FA: encerra a sessão secundária
    A->>FS: cria vinculos (responsável + criança)
    A-->>R: exibe o código de vínculo
```

Uma segunda instância do Firebase (sessão só em memória) é usada porque criar uma conta no
Firebase Authentication já a conecta; com a instância principal, o responsável seria deslogado.

Outro responsável se vincula a uma criança existente informando o código de 6 caracteres
(`VinculoService.vincularPorCodigo`).

### 4.3 Realização de uma atividade

1. A trilha calcula o estado de cada módulo: concluído, disponível (primeiro ou anterior concluído) ou bloqueado.
2. Ao abrir a atividade, o app confere perfil, existência, conclusão e desbloqueio; cria o progresso `em_andamento`.
3. Passos em sequência: narrativa, pergunta pontuada, classificar, escolha, nota, escrita. O botão "Continuar" só habilita com o passo completo.
4. Fechamento: sentimento (obrigatório) e anotação (opcional).
5. Ao concluir: calcula pontuação, nível e alerta; **grava `diarios` e depois `progressos`** (o responsável nunca vê "concluída" sem o diário salvo).

### 4.4 Pontuação e alerta (`src/utils/ansiedade.ts`)

- Cada pergunta pontuada tem 4 respostas: nenhum = 0, leve = 1, moderado = 2, extremo = 3.
- Cada atividade tem 2 perguntas pontuadas: pontuação máxima 6.
- Nível pela proporção: abaixo de 25% nenhum; abaixo de 50% leve; abaixo de 75% moderado; a partir daí extremo.
- **Alerta:** pontuação maior ou igual a 50% do máximo (3 ou mais de 6), por analogia ao corte 6/12 do Mini-SPIN.
- O painel do responsável mostra aviso se qualquer uma das 3 últimas atividades concluídas teve alerta.
- Os valores são um ponto de partida e **precisam ser validados por profissionais de psicologia**. O app não faz diagnóstico.

## 5. Segurança e privacidade

- Cada tela confere o tipo de usuário e redireciona quem não deveria estar nela.
- As regras do Firestore (`firestore.rules`) devem garantir que somente a criança leia `diarios` e
  `amigos`, e que o responsável leia apenas dados de crianças vinculadas a ele.
- Limitações conhecidas: o tipo de perfil é definido pelo app no cadastro (validação no servidor
  exigiria Cloud Functions ou custom claims); o código de vínculo usa `Math.random` (suficiente para
  protótipo); as regras ainda precisam de testes automatizados (Rules Playground ou emulador).

## 6. Fora do escopo desta versão

Notificações (RF-09, RF-10, RF-11), edição e exclusão de contas (RF-08), identificação de padrões
de ansiedade ao longo do tempo (RF-07, parcial) e pedido de senha do responsável (RF-13, parcial).
