let dadosBairros = [];

const inputBusca = document.querySelector("#busca-bairro");
const selectTipo = document.querySelector("#filtro-tipo");
const botaoLimpar = document.querySelector("#limpar-consulta");
const containerResultado = document.querySelector("#resultado-consulta");
// "botões" dos bairros 
const chipsBairro = document.querySelectorAll(".chip-bairro");

// tira acentos e outras coisas que atrapalhariam a consulta
function normalizarTexto(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function escaparHtml(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
}

function montarCartaoBairro(item, tipoFiltro) {
    const mostrarDomiciliar = tipoFiltro === "todos" || tipoFiltro === "domiciliar";
    const mostrarSeletiva = tipoFiltro === "todos" || tipoFiltro === "seletiva";

    return `
        <article class="cartao">
            <div class="cabecalho-cartao">
                <div class="icone cor-verde">
                    <i class="fa-solid fa-map-location-dot"></i>
                </div>
                <div>
                    <h4>${escaparHtml(item.bairro)}</h4>
                    <p class="descricao" style="margin-bottom: 0;">${escaparHtml(item.regiao)}</p>
                </div>
            </div>

            <div class="caixa-info">
                ${mostrarDomiciliar ? `
                    <p>
                        <strong>Coleta domiciliar:</strong> ${escaparHtml(item.domiciliar.dias)}
                        (${escaparHtml(item.domiciliar.periodo)})
                    </p>
                ` : ""}
                ${mostrarSeletiva ? `
                    <p>
                        <strong>Coleta seletiva:</strong> ${escaparHtml(item.seletiva.dias)}
                        (${escaparHtml(item.seletiva.periodo)})
                    </p>
                ` : ""}
            </div>

            <p class="descricao" style="margin-top: 14px; margin-bottom: 0;">
                <strong>Orientação:</strong> ${escaparHtml(item.orientacaoLocal)}
            </p>
        </article>
    `;
}

function renderizarConsulta() {
    if (!containerResultado) return;

    const termoNormalizado = normalizarTexto(inputBusca?.value || "");
    const tipoFiltro = selectTipo?.value || "todos";

    const filtrados = dadosBairros.filter((item) => {
        if (!termoNormalizado) return true;
        return (
            normalizarTexto(item.bairro).includes(termoNormalizado) ||
            normalizarTexto(item.regiao).includes(termoNormalizado)
        );
    });

    if (filtrados.length === 0) {
        containerResultado.innerHTML = `
            <div class="cartao">
                <h4>Nenhum bairro encontrado para "${escaparHtml(inputBusca?.value || "")}"</h4>
                <p class="descricao" style="margin-bottom: 0;">
                    Tente buscar por outro bairro (como Centro, Taboão, Lavapés ou Jardim América)
                    ou consulte os canais oficiais da Prefeitura de Bragança Paulista para verificar
                    o roteiro completo do município.
                </p>
            </div>
        `;
        return;
    }

    containerResultado.innerHTML = `
        <div class="grade grade-2">
            ${filtrados.map((item) => montarCartaoBairro(item, tipoFiltro)).join("")}
        </div>
    `;
}

async function carregarBairros() {
    try {
        const resposta = await fetch("../data/dados-bairros.json");
        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        dadosBairros = await resposta.json();
        renderizarConsulta();
    } catch (erro) {
        console.error("Falha ao carregar os dados dos bairros:", erro);
        if (containerResultado) {
            containerResultado.innerHTML = `
                <div class="cartao">
                    <h4>Não foi possível carregar a base de bairros</h4>
                    <p class="descricao" style="margin-bottom: 0;">
                        Recarregue a página ou tente novamente mais tarde.
                    </p>
                </div>
            `;
        }
    }
}

inputBusca?.addEventListener("input", renderizarConsulta);
selectTipo?.addEventListener("change", renderizarConsulta);

botaoLimpar?.addEventListener("click", () => {
    if (inputBusca) inputBusca.value = "";
    if (selectTipo) selectTipo.value = "todos";
    renderizarConsulta();
});

chipsBairro.forEach((chip) => {
    chip.addEventListener("click", () => {
        if (inputBusca) {
            inputBusca.value = chip.dataset.bairro || "";
        }
        renderizarConsulta();
    });
});

document.querySelector("#form-consulta")?.addEventListener("submit", (evento) => {
    evento.preventDefault();
    renderizarConsulta();
});

carregarBairros();