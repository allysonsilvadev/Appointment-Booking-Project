# Sistema de Agendamento - Clínica Saúde+

Um sistema web desenvolvido para simular o agendamento de consultas médicas de forma intuitiva e rápida. O foco do projeto é a experiência do usuário, guiando o paciente por etapas claras até a confirmação do atendimento.

## Funcionalidades
* **Escolha de Especialidade:** O paciente seleciona o tipo de atendimento que precisa (ex: Nutrição, Fisioterapia, Neurologia).
* **Busca de Unidades no Mapa:** Mostra as clínicas disponíveis na região em um mapa interativo, facilitando a escolha da unidade ideal com base na localização.
* **Seleção de Data e Hora:** Um calendário integrado que bloqueia automaticamente a seleção de dias que já passaram.
* **Painel do Paciente:** Após confirmar o agendamento, o usuário é direcionado para uma tela que lista o seu histórico e suas próximas consultas.

## Tecnologias Utilizadas
* **Front-end base:** HTML5, CSS3 e JavaScript puro (Vanilla JS).
* **Mapas:** TomTom API (Map Display) para a renderização vetorial e geolocalização.
* **Gerenciamento de Estado:** Utilização de Local Storage para armazenar temporariamente as escolhas do usuário durante as etapas do agendamento.

## Como executar o projeto localmente
1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no seu editor de código (recomendado: VS Code).
3. Inicie o projeto utilizando a extensão **Live Server** a partir do arquivo principal (`index.html`). 

> **Nota:** O uso do Live Server ou similar é necessário para que as requisições da API de mapas funcionem corretamente no navegador sem bloqueios de segurança (CORS).
