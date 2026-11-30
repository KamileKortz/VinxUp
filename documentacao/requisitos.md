# Requisitos Funcionais do Sistema

Esta tabela distingue o requisito originalmente definido da situação observada no protótipo atual. O VinxUp é uma ferramenta psicoeducativa de apoio; não realiza diagnóstico nem substitui acompanhamento profissional.

| ID | Nome | Descrição e critério de aceite | Prioridade | Situação no protótipo |
| --- | --- | --- | --- | --- |
| RF-01 | Cadastro de responsável | Permitir cadastro de responsável com nome, e-mail, data de nascimento e senha válidos. | Alta | Implementado. |
| RF-02 | Cadastro de criança vinculada | Permitir que responsável autenticado cadastre criança e crie o vínculo entre as contas. | Alta | Implementado. |
| RF-03 | Autenticação | Permitir entrada com e-mail e senha, verificando o tipo de perfil selecionado; oferecer redefinição de senha. | Alta | Implementado. |
| RF-04 | Atividades progressivas | Apresentar atividades conforme o nível de ansiedade registrado. | Alta | Parcial: seis atividades são desbloqueadas pela conclusão da anterior, não pelo nível de ansiedade. |
| RF-05 | Registro de ansiedade | Registrar ansiedade antes e depois de cada atividade. | Média | Parcial: registra, após a atividade, respostas pontuadas, sentimento e anotação opcional. |
| RF-06 | Histórico de atividades | Permitir ao responsável consultar o histórico da criança. | Média | Implementado; a criança também consulta seu histórico privado. |
| RF-07 | Identificação de padrões | Apresentar padrões derivados dos registros. | Média | Parcial: há gráfico de barras por atividade, sem inferência de padrões ao longo do tempo. |
| RF-08 | Gerenciamento de contas | Editar ou excluir cadastros sem erro. | Alta | Não implementado. |
| RF-09 | Notificações de atividades | Enviar lembretes de atividades conforme configuração. | Baixa | Não implementado. |
| RF-10 | Notificações de registro | Enviar lembretes de registro. | Baixa | Não implementado. |
| RF-11 | Personalizar notificações | Aplicar horários e conteúdo configurados para notificações. | Baixa | Não implementado. |
| RF-12 | Conclusão de atividade | Exibir atividade concluída no histórico. | Alta | Implementado. |
| RF-13 | Controle de permissões | Restringir dados e telas conforme os perfis de criança e responsável. | Média | Parcial: há separação de telas e regras Firestore; não há pedido de senha do responsável. |
