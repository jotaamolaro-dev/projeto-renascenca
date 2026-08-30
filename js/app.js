// inicializar banco de dados local
// O pouchDB vai criar o banco de dados no IndexedDB do navegador

const db = new PouchDB('renascenca_db'); //const de constante db de database

//teste de ligação do banco
//imprimir as informações do banco no console do navegador (F12)

db.info().then(function (info){
    console.log("Banco de dados conectado com sucesso!", info);
});

    //button class="mood-button"
    //selecionar elementos da tel, pegar os botões de humor do HTML
    const botaoHumor = document.querySelectorAll('.mood-button');

    // salvar humor
    //a função abaixo vai ser chamada sempre que o usuário clicar em um botão

    function salvarHumor(evento) { //function de função

        //qual botão foi clicado?
        //usa-se o currentTarget para pegar o botão que foi clicado.
        const botaoClicado = evento.currentTarget;

        //qual humor selecionado?
        //data-mood="exemplo"
        //dataset é uma propriedade do HTML que permite acessar os atributos data-* de um elemento.
        const humorEscolhido = botaoClicado.dataset.mood;

        //construindo o documento que vai pro banco de dados
        //no PouchDB, cada registro precisa de um '_id' único.
        //usando a data em milisegundos é uma ótima forma de garantir que seja único, segundo a AI.

        const registro = {
            _id: new Date().toISOString(), //cria um ID tipo: "2026-08-24T15:42:03.000Z"
            tipo: 'humor',
            valor: humorEscolhido,
            data: new Date().toLocaleDateString('pt-BR')// Ex: "24/08/2026" data no formato brasileiro
        };

        //salvar no banco e dados
        // o PouchDB usa o método 'put' para inserir dados.
        db.put(registro)
        .then(function (resposta) {
            console.log("Humor salvo com sucesso!", resposta);
            alert("Humor registrado: " + humorEscolhido); //pega o humor escolhido e passa aqui
    })
    .catch(function (erro){
        console.error("Erro ao salvar humor:", erro);
    });
    
}
    //conectar clique aos botões
    //preciso agora falar para cada botão, quando for clidado (click ou onClick), rode a função salvarhumor 
    botaoHumor.forEach(botao => {
        botao.addEventListener('click', salvarHumor);
    });

    //ler histórico banco de dados
    // essa função mostra tudo que está salvo no PouchDB e mostra no console.

    //O db.allDocs() é um método assíncrono em JavaScript pertencente às APIs do PouchDB e CouchDB (bancos de dados NoSQL orientados a documentos).
    //  Ele serve para listar, buscar e recuperar múltiplos documentos armazenados no banco de dados de uma só vez. 
    // Em termos simples: enquanto o método db.get() busca apenas um documento por ID, o db.allDocs() funciona como um "buscar todos",
    //permitindo também aplicar filtros por intervalos de IDs ou paginação.

    function carregarHistorico(){
        db.allDocs({
            include_docs: true, //traz o doc completo, não só o id
            descending: true // traz do mais recente para o mais antigo
        })
        .then(function (resultado){
            console.log("📚 Seu histórico salvo no banco:");

            //varre os resultados e imprime um por um
            resultado.rows.forEach(linha => {
                const doc = linha.doc;
                //filtramos para mostrar apenas se for do tipo 'humor'
                if (doc.tipo === 'humor'){
                    console.log('No dia ${doc.data}, você se sentiu: ${doc.valor}');
                }
            });
        })
        .catch(function (erro) {
            console.error("Erro ao buscar histórico:", erro);
        });
    }

    //executa a leitura assim que o arquivo JS é carregado
    carregarHistoricoHumor();