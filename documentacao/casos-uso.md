# Casos de Uso do VinxUp

## Atores

- **Criança:** realiza as atividades, registra sentimento e anotação, consulta o próprio histórico e personaliza o Amigo.
- **Responsável:** cria a própria conta, cadastra ou vincula crianças e acompanha os dados compartilháveis.
- **Sistema:** autentica usuários, calcula pontuação e alerta, controla a progressão e aplica regras de acesso.

## Casos implementados

| Caso | Ator principal | Resultado |
| --- | --- | --- |
| Cadastrar responsável | Responsável | Cria perfil e entra no painel. |
| Cadastrar criança vinculada | Responsável | Cria conta infantil, código de vínculo e vínculo inicial. |
| Vincular por código | Responsável | Cria vínculo adicional quando o código existe. |
| Autenticar | Criança ou responsável | Verifica credenciais e tipo de perfil. |
| Realizar atividade | Criança | Desbloqueia atividade, registra progresso e salva diário no fechamento. |
| Consultar histórico | Criança | Exibe atividades concluídas, sentimento e anotação próprios. |
| Acompanhar criança | Responsável | Exibe progresso, acesso, alerta e gráfico, sem conteúdo privado. |
| Personalizar Amigo | Criança | Salva nome, gênero, espécie e cor do personagem. |

## Casos previstos, mas não implementados

Gerenciamento de contas, notificações, configuração de notificações e identificação automática de padrões permanecem como evoluções. A progressão por nível de ansiedade e o registro antes/depois da atividade também não estão implementados como previstos originalmente.

## Relações importantes

A realização da atividade inclui sua conclusão e o registro de fechamento. O alerta de ansiedade elevada ocorre quando a pontuação da atividade alcança o limite configurado. A autorização não é apresentada como um caso de uso isolado para a criança: ela é verificada nas telas e nas regras do Firestore a cada operação de dados.
