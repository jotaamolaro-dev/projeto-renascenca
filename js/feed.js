// 1. Conexão com o banco (O mesmo que já usamos!)
const db = new PouchDB('renascenca_db');

// 2. Descobrindo em qual "Caderno" estamos
// O JavaScript lê a barra de endereços (URL) para pegar o "?caderno=pessoal"
const parametrosURL = new URLSearchParams(window.location.search);
const cadernoAtual = parametrosURL.get('caderno') || 'pessoal'; // Se não achar nada, abre o pessoal por padrão

// Nomes bonitos para exibir no título
const nomesCadernos = {
    'pessoal': 'Meu Diário Pessoal',
    'projetos': 'Dev & Projetos',
    'trilhas': 'Trilhas e Natureza'
};

// Muda o título do HTML para o nome do caderno que abrimos
document.getElementById('titulo-caderno-atual').textContent = nomesCadernos[cadernoAtual];


// 3. Controlando a "Folha de Papel" (O Modal de Escrever)
const modal = document.getElementById('modal-escrever');
const btnNovaMemoria = document.getElementById('btn-nova-memoria');
const btnFecharModal = document.getElementById('btn-fechar-modal');
const btnSalvarPost = document.getElementById('btn-salvar-post');

// Quando clica em "+ Nova Memória", tiramos a classe 'oculto' para a folha subir
btnNovaMemoria.addEventListener('click', () => {
    modal.classList.remove('oculto');
});

// Quando clica em "Cancelar", devolvemos a classe 'oculto' para a folha descer
btnFecharModal.addEventListener('click', () => {
    modal.classList.add('oculto');
});


// 4. A Lógica de Salvar no Banco
btnSalvarPost.addEventListener('click', () => {
    const titulo = document.getElementById('input-titulo').value;
    const texto = document.getElementById('input-texto').value;

    // Se o cara tentar salvar um post vazio, não deixamos!
    if (texto.trim() === '') {
        alert("A página está em branco. Escreva algo para salvar.");
        return;
    }

    const novoPost = {
        _id: 'post_' + new Date().getTime(), // ID único
        tipo: 'registro_diario',             // Tipo do documento
        caderno: cadernoAtual,               // Salva DE QUAL diário é esse post
        titulo: titulo,
        texto: texto,
        humor: '☁️ Neutro', // Fixo por enquanto, no futuro integraremos com o Mood Tracker!
        dataVisual: new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }), // Ex: "26 de Agosto de 2026"
        timestamp: new Date().toISOString()
    };

    // Salva no PouchDB
    db.put(novoPost)
        .then(() => {
            // Limpa a folha de papel
            document.getElementById('input-titulo').value = '';
            document.getElementById('input-texto').value = '';
            // Esconde a folha de papel
            modal.classList.add('oculto');
            // Recarrega o feed para mostrar o novo post!
            carregarFeed(); 
        })
        .catch(erro => console.error("Erro ao salvar o post:", erro));
});


// 5. Função para ler o banco e exibir na tela
function carregarFeed() {
    const containerTimeline = document.getElementById('container-timeline');
    const msgVazio = document.getElementById('msg-vazio');

    // Busca tudo do banco, do mais novo para o mais velho
    db.allDocs({ include_docs: true, descending: true })
        .then(resultado => {
            // Filtra: Queremos apenas os posts DO CADERNO ATUAL
            const posts = resultado.rows
                .map(linha => linha.doc)
                .filter(doc => doc.tipo === 'registro_diario' && doc.caderno === cadernoAtual);

            // Limpa a tela antes de desenhar os posts
            containerTimeline.innerHTML = '';

            if (posts.length === 0) {
                containerTimeline.appendChild(msgVazio);
                msgVazio.style.display = 'block';
            } else {
                msgVazio.style.display = 'none';

                // Para cada post que achou no banco, "desenha" o HTML dele na tela
                posts.forEach(post => {
                    const article = document.createElement('article');
                    article.className = 'card-post';

                    // Aqui construímos o visual do Card do Instagram que fizemos no HTML de teste
                    let htmlPost = `
                        <div class="post-cabecalho">
                            <span class="post-data">${post.dataVisual}</span>
                            <span class="post-humor">${post.humor}</span>
                        </div>
                    `;

                    // Se no futuro tivermos foto, ela entra aqui!
                    /* 
                    htmlPost += `
                        <div class="post-midia placeholder-foto">
                            <span>📷 Foto futura</span>
                        </div>
                    `; 
                    */

                    htmlPost += `
                        <div class="post-conteudo">
                            ${post.titulo ? `<h3>${post.titulo}</h3>` : ''}
                            <p>${post.texto}</p>
                        </div>
                    `;

                    article.innerHTML = htmlPost;
                    containerTimeline.appendChild(article);
                });
            }
        })
        .catch(erro => console.error("Erro ao carregar o feed:", erro));
}

// Quando a tela abre, manda ler o feed!
carregarFeed();