# VinxUp — Descrição de Interface

## Identidade visual

A interface usa tons pastel de azul, creme, amarelo manteiga, castanho e azul-marinho, com superfícies claras, cartões e bordas arredondadas. A paleta procura transmitir acolhimento e reduzir o excesso de estímulos. O projeto usa as fontes do sistema; não há, nesta versão, uma fonte externa como Fredoka ou Nunito configurada no código.

## Componentes e telas

- **Mascote e balões:** a lontra Lavi conduz as atividades por balões de fala. O Amigo é um personagem que a criança pode nomear e personalizar.
- **Acesso:** o seletor em formato de pílula diferencia “Sou responsável” e “Sou usuário”. A conta deve corresponder ao tipo escolhido.
- **Campos e cartões:** campos de entrada e cartões apresentam fundo claro, bordas arredondadas e contraste para títulos, mensagens e ações.
- **Trilha:** apresenta seis nós em um percurso sinuoso. Cada nó pode estar concluído, disponível ou bloqueado; somente a atividade seguinte à última concluída fica disponível.
- **Atividade:** exibe narrativa, perguntas, escolhas, classificações, notas de crença e escrita guiada. O avanço depende da conclusão de cada etapa.
- **Fechamento:** exige a escolha de um entre cinco emojis de sentimento e permite anotação opcional.
- **Navegação da criança:** possui três abas: Trilha, Histórico e Perfil. A personalização do Amigo é acessada pelo Perfil.
- **Navegação do responsável:** possui abas para Painel, Cadastro de criança e Vínculo por código.

## Privacidade na interface

O painel do responsável mostra quantidade de atividades concluídas, último acesso, nível, pontuação e gráfico de barras por atividade. Ele não mostra respostas, sentimento, anotações nem dados de personalização do Amigo. Essa separação também é representada nas regras do Firestore.
