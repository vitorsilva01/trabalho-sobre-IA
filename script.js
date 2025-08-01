const perguntaArea = document.querySelector(".pergunta");
const respostasArea = document.querySelector(".respostas");
const final = document.querySelector(".final");
const historiaTexto = document.querySelector(".historia");

const perguntas = [
    {
        enunciado: "Você é convidado a participar de um projeto de IA em sua escola. Qual papel você assume?",
        alternativas: [
            { texto: "Designer de soluções criativas com IA.", afirmacao: "Você buscou inovar com empatia e criatividade." },
            { texto: "Pesquisador dos impactos éticos da IA.", afirmacao: "Você liderou reflexões sobre os limites da tecnologia." }
        ]
    },
    {
        enunciado: "Surge uma IA que escreve poesias automaticamente. O que você faz?",
        alternativas: [
            { texto: "Uso para aprender estruturas poéticas.", afirmacao: "Transformou a IA em aliada da criatividade." },
            { texto: "Prefiro escrever tudo sozinho.", afirmacao: "Valorizou a expressão totalmente humana." }
        ]
    },
    {
        enunciado: "Você descobre um app de IA que simula personalidades. Como reage?",
        alternativas: [
            { texto: "Testa para entender seus limites.", afirmacao: "Explorou com responsabilidade e curiosidade." },
            { texto: "Evita, achando invasivo demais.", afirmacao: "Defendeu limites claros entre real e simulado." }
        ]
    },
    {
        enunciado: "Uma IA ajuda no diagnóstico médico. Você:",
        alternativas: [
            { texto: "Confia, mas sempre com revisão humana.", afirmacao: "Acredita no equilíbrio entre máquina e empatia humana." },
            { texto: "Desconfia e prefere métodos tradicionais.", afirmacao: "Valoriza a experiência humana no cuidado." }
        ]
    },
    {
        enunciado: "Você recebe uma bolsa para estudar IA. Qual área escolhe?",
        alternativas: [
            { texto: "Desenvolvimento de IA ética e transparente.", afirmacao: "Trilhou o caminho da responsabilidade tecnológica." },
            { texto: "Criação de jogos interativos com IA.", afirmacao: "Levou a IA ao entretenimento criativo e positivo." }
        ]
    }
];

let atual = 0;
let historiaFinal = "";

function mostrarPergunta() {
    if (atual >= perguntas.length) {
        mostrarResultado();
        return;
    }
    const pergunta = perguntas[atual];
    perguntaArea.textContent = pergunta.enunciado;
    respostasArea.innerHTML = "";
    pergunta.alternativas.forEach((alt) => {
        const btn = document.createElement("button");
        btn.textContent = alt.texto;
        btn.onclick = () => selecionarResposta(alt);
        respostasArea.appendChild(btn);
    });
}

function selecionarResposta(alt) {
    historiaFinal += alt.afirmacao + " ";
    atual++;
    mostrarPergunta();
}

function mostrarResultado() {
    perguntaArea.textContent = "Fim da jornada!";
    respostasArea.innerHTML = "";
    final.style.display = "block";
    historiaTexto.textContent = historiaFinal.trim();
}

mostrarPergunta();
