# Arquitetura do VinxUp

## Tecnologias

O protótipo é desenvolvido em React Native 0.81 com Expo SDK 54, Expo Router, TypeScript e Firebase. O Firebase Authentication autentica por e-mail e senha; o Cloud Firestore armazena os dados. Em dispositivos nativos, a sessão é persistida com AsyncStorage.

## Organização do código

| Local | Responsabilidade |
| --- | --- |
| `app/` | Rotas do Expo Router; cada arquivo encaminha para uma tela. |
| `src/telas/` | Fluxos e estado das telas. |
| `src/componentes/` | Componentes visuais reutilizáveis. |
| `src/services/` | Firebase, sessão, usuários, vínculos, progresso, diário, acesso, Amigo e conteúdo da trilha. |
| `src/types/` | Tipos de domínio. |
| `src/utils/` | Pontuação, alertas, datas e tema. |

O conteúdo da trilha permanece no código em `TrilhaService.ts`; não é buscado no banco nesta versão.

## Dados e privacidade

| Coleção | Conteúdo | Leitura prevista |
| --- | --- | --- |
| `usuarios` | Perfil, tipo, data de nascimento e, para criança, código e criador. | Apenas o próprio usuário. |
| `codigosVinculo` | Código de seis caracteres e identificação da criança. | Usuário autenticado que conhece o código, por leitura direta. |
| `vinculos` | Relação responsável–criança. | Participantes do vínculo. |
| `progressos` | Estado, datas, pontuação, nível e alerta da atividade. | Criança e responsáveis vinculados. |
| `diarios` | Respostas, notas, escritas, sentimento e anotação. | Apenas a criança. |
| `amigos` | Personalização do Amigo. | Apenas a criança. |
| `acessos` | Último acesso da criança. | Criança e responsáveis vinculados. |

As regras em `vinxup/firestore.rules` restringem os acessos descritos, mantêm códigos e vínculos imutáveis e validam os campos principais. Elas devem ser publicadas no Firebase antes do uso do aplicativo. A classificação do perfil ainda é definida pelo cliente no cadastro; não há Custom Claims ou validação por servidor nesta versão.

## Fluxos relevantes

- No cadastro de criança, é usada uma segunda instância Firebase com sessão em memória para criar a conta sem encerrar a sessão do responsável.
- A atividade cria um progresso `em_andamento`; ao concluir, salva primeiro o diário privado e depois o progresso público como `concluida`.
- O alerta é acionado a partir de 50% da pontuação máxima; o painel considera alguma das três últimas atividades concluídas com alerta.
- A progressão é linear: a atividade seguinte exige a conclusão da anterior.
