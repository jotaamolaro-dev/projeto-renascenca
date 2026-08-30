# 📋 Backlog - Projeto Renascença

## 🛠️ Débitos Técnicos e Melhorias (Refatoração)
- [ ] **Acessibilidade:** Criar um botão/função global para aumentar ou diminuir o tamanho das fontes (A+ / A-) para facilitar a leitura.
- [ ] **Ajuste de Micro-interações:** Revisar a animação dos cards da Estante de Diários para que o movimento seja mais alinhado com o da Tela Inicial.
- [ ] **Gerenciamento de Hábitos:** Substituir os hábitos fixos no HTML por um campo de "Adicionar Novo Hábito", salvando a lista dinamicamente no PouchDB.
- [ ] **Melhoria do Timer Pomodoro:** Arrumar o timer e colocar uma função de recomeçar do início o contador, e também fazer gráficos de visualização de tempo de foco

## 🚀 Novas Funcionalidades (Features)
- [ ] **Dashboard de Humor (Mood Tracker):** Criar uma página de resumo mensal utilizando a biblioteca `Chart.js` para exibir gráficos de humor e estatísticas de hábitos cumpridos.
- [ ] **Metadados e Mapas no Diário:** Implementar upload de fotos nos posts. Usar a biblioteca `exif-js` para extrair latitude/longitude e a biblioteca `Leaflet.js` para renderizar um mapa do local exato da memória.
- [ ] **Perfil estilo "Instagram":** Criar uma visualização em grid (3 colunas) apenas com as fotos dos diários.

## 📡 Infraestrutura e Banco de Dados
- [ ] **Sincronização Offline-First:** Subir um container Docker com CouchDB na máquina Linux local para fazer a sincronização automática dos dados via rede Wi-Fi com o celular.