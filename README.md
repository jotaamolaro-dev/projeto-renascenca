# 🏛️ Projeto Renascença

Um Progressive Web App (PWA) construído com arquitetura Offline-First, focado em organização pessoal, produtividade acadêmica e bem-estar. O projeto unifica rastreamento de hábitos, gestão de foco e um diário digital privado, garantindo que os dados permaneçam seguros e restritos ao dispositivo do usuário.

## ✨ Funcionalidades Principais
* **Diário Digital (Journaling):** Timeline estruturada para registros textuais e acompanhamento de humor, organizada por "cadernos" temáticos.
* **Rastreador de Hábitos:** Checklist dinâmico para construção e manutenção de rotinas diárias.
* **Hub Acadêmico:** Dashboard com contagem regressiva para períodos de avaliação e cronômetro Pomodoro (25min) para blocos de estudo profundo.
* **Privacidade (Offline-First):** Utilização de banco de dados local no navegador, garantindo independência de conexão e segurança absoluta dos registros pessoais.

## 🛠️ Tecnologias e Arquitetura
* **Frontend:** HTML5, CSS3 (Arquitetura modular com variáveis CSS) e Vanilla JavaScript (ES6+).
* **Banco de Dados:** [PouchDB](https://pouchdb.com/) (NoSQL) operando localmente no navegador via IndexedDB.
* **Design Pattern:** Manipulação direta do DOM e UI/UX focada em micro-interações fluidas.

## 🚀 Como Executar o Projeto
1. Clone este repositório no seu terminal:
   ```bash
   git clone [https://github.com/joaoamolaro/projeto-renascenca.git](https://github.com/joaoamolaro/projeto-renascenca.git)

   Abra a pasta do projeto no VS Code ou editor de preferência.

    Inicie um servidor web local (recomenda-se a extensão Live Server).

    Acesse o projeto através do localhost (geralmente http://127.0.0.1:5500/html/index.html).

📈 Próximos Passos (Backlog)

    Dashboard visual com Chart.js para compilação de dados do Mood Tracker.

    Suporte a anexo de fotos no diário com extração de metadados EXIF e renderização de mapas via Leaflet.js.

    Sincronização remota configurada via container Docker rodando Apache CouchDB.

👨‍💻 Autor

João Amolaro

Desenvolvedor de Software | Graduando em Análise e Desenvolvimento de Sistemas (TADS)
