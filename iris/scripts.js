const perguntas = [
    { 
        texto: "Qual é a coisa que eu mais amo em você?",
        opcoes: [
            "Seu sorriso",
            "Seu jeito",
            "Seu olhar",
            "Tudo 😚"
        ], mensagem:"Eu amo cada detalhe seu, mas principalmente o seu jeito unico."
    },

    { 
        texto: "Quando eu penso em você, eu sinto?",
        opcoes: [
            "Paz",
            "Alegria",
            "Saudade",
            "Tudo isso junto ❤️"
        ], mensagem:"você é minha paz e minha felicidade ao mesmo tempo."
    },

    { 
        texto: "Você sabe o que eu quero com você?",
        opcoes: [
            "Viver momentos incríveis",
            "Construir memórias",
            "Ficar do seu lado sempre",
            "Um futuro inteiro juntos 💍"
        ], mensagem: "Eu quero um futuro inteiro ao seu lado,construindo nossa historia."
    },

{
    texto: "Se o amor fosse um lugar, onde o nosso estaria?",
    opcoes: [
        "🌅 Em um pôr do sol só nosso",
        "🌌 Em um universo onde só existe a gente",
        "🌊 Em qualquer lugar, desde que seja ao seu lado",
        "🏡 No lugar onde você se sentir segura"
    ],
    mensagens: [
        "E eu seguraria sua mão enquanto o céu ficasse rosa 💗",
        "Porque quando estou com você, o resto do mundo desaparece ✨",
        "O lugar nunca importa… você é o meu destino 🌊💖",
        "Seu conforto é onde eu quero morar pra sempre 🏡❤️"
    ]
},

{
    texto: "Qual é o meu maior medo quando se trata de você?",
    opcoes: [
        "💔 Te perder",
        "⏳ Não aproveitar cada momento",
        "😶 Não demonstrar o quanto eu sinto",
        "🌎 Que o mundo tente nos afastar"
    ],
    mensagens: [
        "Porque você se tornou a parte mais importante de mim 💓",
        "Cada segundo com você é precioso demais ⏳💘",
        "O que eu sinto é grande demais pra ficar guardado ❤️",
        "Nada é mais forte do que o que eu sinto por você 🌎✨"
    ]
},

{
    texto: "Quando eu penso no futuro, você é:",
    opcoes: [
        "✨ Um sonho",
        "🌤️ Uma esperança",
        "💍 Um plano",
        "❤️ Uma certeza"
    ],
    mensagens: [
        "E é o sonho mais bonito que eu já tive ✨💖",
        "Você é minha luz nos dias nublados 🌤️💘",
        "Eu não brinco quando penso em nós 💍❤️",
        "Entre todas as dúvidas do mundo, você é minha única certeza ❤️"
    ]
}

];

let perguntaAtual = 0;

const perguntaEL = document.getElementById("pergunta");
const opcoesEL = document.getElementById("opcoes");
const resultadoEL = document.getElementById("resultado");
const proximoBtn = document.getElementById("proximoBtn");

function carregarPergunta() {
    resultadoEL.innerHTML = "";
    opcoesEL.innerHTML = "";

    perguntaEL.innerText = perguntas[perguntaAtual].texto;

    perguntas[perguntaAtual].opcoes.forEach(function(opcao, indice) {
        const botao = document.createElement("button");
        botao.innerText = opcao;

        botao.onclick = function() {
            mostrarResultado(indice);
        };

        opcoesEL.appendChild(botao);
    });
}

function mostrarResultado(indiceSelecionado) {

    const pergunta = perguntas[perguntaAtual];

    // Se for pergunta antiga (tem "mensagem")
    if (pergunta.mensagem) {
        resultadoEL.innerText = pergunta.mensagem;
    }

    // Se for pergunta nova (tem "mensagens")
    if (pergunta.mensagens) {
        resultadoEL.innerText = pergunta.mensagens[indiceSelecionado];
    }

}

proximoBtn.onclick = function() {
    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
        carregarPergunta();
        resultadoEL.innerText = "";
    } else {
        document.getElementById("quiz").style.display="none";
        document.getElementById("final").classList.remove("hidden");
       document.getElementById("musica").play();
       setInterval(criarExplosaoAmor, 1500);
        setTimeout(() => {
        document.getElementById("mensagemFinal").classList.remove("hidden");
    }, 5000);
};
}

carregarPergunta();


function criarCoracao(){
    const coracao=document.createElement("div");
    coracao.classList.add("coracao");
    coracao.innerText = "💖"



    coracao.style.left = Math.random() * 100  + "vw";
    coracao.style.animationDuration = (Math.random() * 3+3)  + "s";
    coracao.style.fontSize = (Math.random()* 20+20)+ "px";
     document.body.appendChild(coracao);
     setTimeout(() => {
        coracao.remove();
     }, 6000);
}
 setInterval(criarCoracao, 300);

 function criarExplosaoAmor() {

    for (let i = 0; i < 20; i++) {

        const texto = document.createElement("div");
        texto.classList.add("eu-te-amo");
        texto.innerText = "EU TE AMO IRIS ❤️";

        // posição inicial no centro
        texto.style.left = "50%";
        texto.style.top = "50%";

        // direção aleatória
        const x = (Math.random() - 0.5) * 100 + "vw";
        const y = (Math.random() - 0.5) * 100 + "vh";

        texto.style.setProperty("--x", x);
        texto.style.setProperty("--y", y);

        // tamanho aleatório
        texto.style.fontSize = (Math.random() * 25 + 20) + "px";

        // cores alternando
        const cores = ["#ff4e8a", "#ff85c2", "#ffffff", "#ff0000"];
        texto.style.color = cores[Math.floor(Math.random() * cores.length)];

        document.body.appendChild(texto);

        setTimeout(() => {
            texto.remove();
        }, 4000);
    }
}

























































































