
const botaoMenu = document.querySelector(".botao-menu");
const navegacao = document.querySelector("#navegacao-principal");
const linksNavegacao = document.querySelectorAll("#navegacao-principal a");
const iconeMenu = botaoMenu?.querySelector("i");
const textoMenu = botaoMenu?.querySelector("span");

function definirMenuAberto(estaAberto) {
    if (!botaoMenu || !navegacao) return;

    navegacao.classList.toggle("aberto", estaAberto);
    botaoMenu.setAttribute("aria-expanded", String(estaAberto));
    botaoMenu.setAttribute(
        "aria-label",
        estaAberto ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );

    if (iconeMenu) {
        iconeMenu.className = estaAberto
            ? "fa-solid fa-xmark"
            : "fa-solid fa-bars";
    }

    if (textoMenu) {
        textoMenu.textContent = estaAberto ? "Fechar" : "Menu";
    }
}

botaoMenu?.addEventListener("click", () => {
    const menuEstaAberto = botaoMenu.getAttribute("aria-expanded") === "true";
    definirMenuAberto(!menuEstaAberto);
});


linksNavegacao.forEach((linkNavegacao) => {
    linkNavegacao.addEventListener("click", () => definirMenuAberto(false));
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        definirMenuAberto(false);
    }
});

const telaComputador = window.matchMedia("(min-width: 901px)");
telaComputador.addEventListener("change", (evento) => {
    if (evento.matches) definirMenuAberto(false);
});


const secoes = document.querySelectorAll(
    "#horarios, #categorias, #orientacoes, #locais"
);

if ("IntersectionObserver" in window) {
    const observadorSecoes = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;

            linksNavegacao.forEach((linkNavegacao) => {
                const linkApontaParaSecao =
                    linkNavegacao.getAttribute("href") === `#${entrada.target.id}`;

                linkNavegacao.classList.toggle("ativo", linkApontaParaSecao);

                if (linkApontaParaSecao) {
                    linkNavegacao.setAttribute("aria-current", "location");
                } else {
                    linkNavegacao.removeAttribute("aria-current");
                }
            });
        });
    }, {

        rootMargin: "-20% 0px -65% 0px",
        threshold: 0
    });

    secoes.forEach((secao) => observadorSecoes.observe(secao));
}

const botaoVoltarAoTopo = document.querySelector("#voltar-ao-topo");

function atualizarVisibilidadeBotaoTopo() {
    if (!botaoVoltarAoTopo) return;
    botaoVoltarAoTopo.hidden = window.scrollY < 350;
}

window.addEventListener("scroll", atualizarVisibilidadeBotaoTopo, { passive: true });
atualizarVisibilidadeBotaoTopo();

botaoVoltarAoTopo?.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
