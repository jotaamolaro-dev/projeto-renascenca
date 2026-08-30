// ==========================================
// 1. LÓGICA DA CONTAGEM REGRESSIVA (PROVAS)
// ==========================================

function calcularDiasRestantes() {
    // Definimos a data alvo (14 de setembro de 2026 às 00:00)
    // Nota no JS: O mês em JavaScript começa no zero (Janeiro = 0), então Setembro é 8.
    const dataProvas = new Date(2026, 8, 14);
    const hoje = new Date();

    //calcula a diferença em ms
    const diferencaEmMilissegundos = dataProvas - hoje;

    //converte milisegundos para dias
    // 1 dia = 1000ms * 60s * 60m * 24h = 86.400.000ms

    const diasRestantes = Math.ceil(diferencaEmMilissegundos / (1000 * 60 * 60 * 24));

    const elementoDias = document.getElementById('dias-restantes');

    if (diasRestantes > 0) {
        elementoDias.textContent = diasRestantes;
    } else if (diasRestantes === 0) {
        elementoDias.textContent = "HOJE!";
        elementoDias.style.color = "var(--cor-destaque)";
            } else {
                elementoDias.textContent = "Passou";
            }
}

// ==========================================
// 2. LÓGICA DO CRONÔMETRO (POMODORO)
// ==========================================

let tempoEmSegundos = 25 * 60;  // 25 minutos x 60 segundos = 1500 segundos
let intervalo = null; // Variável que guardará o "motor" do relógio

const displayRelogio = document.getElementById('relogio');
const btnIniciar = document.getElementById('btn-iniciar-foco');
const btnPausar = document.getElementById('btn-pausar-foco');

//função que formata 1500 segundos para o formato "25:00"
function atualizarDisplay() {
    const minutos = Math.floor(tempoEmSegundos / 60);
    const segundos = tempoEmSegundos % 60;

    //o padStart coloca um '0' ma fremte se for menor que 10
    const minutosFormatados = String(minutos).padStart(2, '0');
    const segundosFormatados = String(segundos).padStart(2, '0');

    displayRelogio.textContent = `${minutosFormatados}:${segundosFormatados}`;
}

//função que roda a cada 1 segundo
function tick() {
    if (tempoEmSegundos > 0) {
        tempoEmSegundos--; //decrementa cada segundo
        atualizarDisplay();
    } else {
        //Quando chega a zero, para o relógio
        clearInterval(intervalo);
        alert("Sessão de foco concluída! Descanse 5 minutos.");
        //Reseta o botão
        btnIniciar.textContent = "Nova sessão";
        btnPausar.classList.add('oculto');
    }
}

// Ação do botão iniciar
btnIniciar.addEventListener('click', () => {
    // Se o relógio não estiver rodamdo
    if (!intervalo) {
        //Cria um motor que roda a função 'tick' a cada 1000 ms (1 segundo)
        intervalo = setInterval(tick, 1000);

        btnIniciar.textContent = "Estudando...";
        btnIniciar.style.backgroundColor = "#7A6F62"; //muda a cor para indicar que está ativo
        btnPausar.classList.remove('oculto'); // Mostra o botão de pausar
    }
});

//Ação do botão pausar
btnPausar.addEventListener('click', () => {
    //para o motor do relógio
    clearInterval(intervalo);
    intervalo = null; //zera a variável para sabermos que está pausado

    btnIniciar.textContent = "Retomar Foco";
    btnIniciar.style.backgroundColor = "var(--cor-destaque)"; //voltar a cor original
    btnPausar.classList.add('oculto'); //esconde o botão de pausa
});

// ==========================================
// 3. INICIALIZAÇÃO DA PÁGINA
// ==========================================
// Executa o cálculo dos dias e escreve "25:00" na tela assim que a página abre

calcularDiasRestantes();
atualizarDisplay();