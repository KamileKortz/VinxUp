# Visão do Projeto — VinxUp

**Produto:** protótipo psicoeducativo de apoio ao enfrentamento da ansiedade social na infância.  
**Público pretendido:** crianças de 10 a 13 anos com possíveis sinais leves de ansiedade social e seus responsáveis. A faixa etária orienta o conteúdo, mas ainda não é validada automaticamente pelo cadastro.

## Contexto e objetivo

O VinxUp usa histórias escolares, personagens e exercícios inspirados em princípios da Terapia Cognitivo-Comportamental (TCC) para incentivar a identificação de situações, pensamentos automáticos, sentimentos e pensamentos alternativos. Não formula diagnósticos nem substitui psicoterapia ou avaliação profissional.

O objetivo do protótipo é oferecer uma trilha curta e progressiva, registrar indicadores ao fim das atividades e permitir que responsáveis acompanhem apenas o progresso compartilhável, preservando respostas e anotações privadas da criança.

## Personas

- **Criança:** realiza atividades mediadas pelo personagem Lavi, registra como se sentiu e pode personalizar o personagem Amigo.
- **Responsável:** cadastra crianças, vincula-se por código e acompanha progresso, último acesso e alertas.

## Escopo implementado

- cadastro e autenticação por e-mail e senha para responsável e criança;
- vínculo inicial no cadastro da criança e vínculo adicional por código de seis caracteres;
- uma trilha "Na escola" com seis atividades, liberadas na ordem de conclusão;
- pontuação das perguntas reflexivas, nível de ansiedade e alerta a partir de 50% da pontuação máxima;
- histórico privado da criança; personalização do Amigo; painel e acompanhamento do responsável;
- regras Firestore versionadas para separar dados privados e dados compartilháveis.

Uma criança pode ter mais de um responsável vinculado e um responsável pode acompanhar mais de uma criança. As respostas individuais, anotações, sentimento e personalização do Amigo não são exibidos ao responsável.

## Evoluções previstas

- progressão baseada em critérios clínicos validados, e não somente na atividade anterior;
- registros antes e depois da atividade;
- identificação de padrões ao longo do tempo;
- gerenciamento de contas e notificações;
- validação profissional do conteúdo e do limiar de alerta;
- testes automatizados das regras de segurança e testes de usabilidade com o público-alvo.
