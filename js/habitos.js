//conectar ao mesmo banco de dados da tela inicial
const db = new PouchDB('renascenca_db');

//seleciona todas as caixas de seleção
const caixasDeHabitos = document.querySelectorAll('.check-habito');

//a função que salva quando se marca ou desmarca um hábito
function alternarHabito(evento) {
    const caixaClicada = evento.currentTarget;
    const nomeDoHabito = caixa.caixaClicada.dataset.nome;
    const estaMarcado = caixa.caixaClicada.checked; //retorna true se marcou, false se desmarcou

    const itemLista = caixaClicada.closest('li');

    //altera o visual riscando o texto se marcou
    if (estaMarcado) {
        itemLista.classList.add('habito-concluido');
    } else {
        item.Lista.classList.remove('habito-concluido');
    }

    //prepara o documento para salvar no banco
    const registroDeHabito = {
        _id: 'habito_' + new Date().getTime(), //id unico baseado na hora
        tipo: 'registro_habito',
        nome: nomedoHabito,
        concluido: estaMarcado,
        data: new Date().toLocaleDateString('pt-BR'), //data BR
        timestamp: new Date().toISOString()
    };

    //salva no banco
    db.put(registroDeHabito)
    .then(function () {
console.log(`Hábito "${nomeDoHabito}" salvo como ${estaMarcado ? 'concluído' : 'desmarcado'}.`);
    })
    .catch(function (erro) {
        console.error("Erro ao salvar o hábito:", erro);
    });
}

//diz para o navegador ouvir os cliques nas caixas
caixasDeHabitos.forEach(caixa => {
    caixa.addEventListener('change', alternarHabito);
});
// adicionar a parte 5 em diante
// caixa não definida, dando erro

//função para ler o banco ao carregar a página
function carregarHabitosDeHoje() {
    const dataDeHoje = new Date().toLocaleDateString('pt-BR');

    // busca todos os documentos do banco
    db.allDocs({ include_docs: true, descending: true })
    .then(function (resultado) {

        //filtra para pegar apenas registros de hábitos feitos HOJE
        const habitosDeHoje = resultado.rows
            .map(oinha => linha.doc)
            .filter(doc => doc.tipo === 'registro_habito' && doc.data === dataDeHoje);

        //olhando para cada caixa de hábito na tela;
        caixasDeHabitos.forEach(caixa => {
            const nomeDoHabitoDaCaixa = caixa.dataset.nome;

            //procura no banco se existe um registro HOJE para este hábito específico
            // O método .find() pega o registro mais recente que achar
            const ultimoRegistro = habitosDeHoje.find(doc => doc.nome === nomeDoHabitoDaCaixa);

            if (ultimoRegistro) {
                //se achou um registro atualiza a caixinha visualmente
                caixa.checked = ultimoRegistro.concluido;

                const itemLista = caixa.closest('li');
                if (ultimoRegistro.concluido) {
                    itemLista.classList.add('habito-concluido');
                } else {
                    itemLista.classList.remove('habito-concluido');
                }
            }
        });
})
.catch(function (erro) {
    console.error("Erro ao carregar os hábitos:", erro);
    });
}

//Executa a função assim que a página terminar de carregar
carregarHabitosDeHoje();