/**
 * SQL Burger: O Bug do Sistema
 * Motor principal de execução SQLite via WebAssembly (SQL.js),
 * validação de resultados, sistema de tentativas e progressão de níveis.
 */

// ============================================================================
// 1. NÍVEIS, BANCO INICIAL E DESAFIOS
// ============================================================================
const NIVEIS_META = {
    1: { numero: "01", tag: "NÍVEL 01", missao: "RECUPERAÇÃO" },
    2: { numero: "02", tag: "NÍVEL 02", missao: "AUDITORIA" },
    3: { numero: "03", tag: "NÍVEL 03", missao: "RESTAURAÇÃO" }
};

const SQL_SEED_INICIAL = `
CREATE TABLE restaurantes (
    id_restaurante INTEGER PRIMARY KEY,
    restaurante TEXT NOT NULL,
    categoria TEXT NOT NULL
);

CREATE TABLE pedidos_novo (
    id_pedido INTEGER PRIMARY KEY,
    id_restaurante INTEGER,
    cliente TEXT NOT NULL,
    valor INTEGER NOT NULL
);

INSERT INTO restaurantes (id_restaurante, restaurante, categoria) VALUES
    (1, 'Burger Byte', 'Hambúrguer'),
    (2, 'Query Pizza', 'Pizzaria'),
    (3, 'Join Tacos', 'Mexicana'),
    (4, 'Null Shake', 'Sobremesas'),
    (5, 'Index Grill', 'Hambúrguer');

INSERT INTO pedidos_novo (id_pedido, id_restaurante, cliente, valor) VALUES
    (101, 1, 'Ana Silva', 45),
    (102, 1, 'Bruno Costa', 80),
    (103, 2, 'Carla Souza', 65),
    (104, 3, 'Diego Lima', 30),
    (105, 1, 'Elena Rocha', 95),
    (106, 5, 'Fábio Melo', 55),
    (107, 99, 'Cliente Órfão', 40);
`;

const desafios = [
    // --- NÍVEL 01: RECUPERAÇÃO ---
    {
        nivel: 1,
        id: 1,
        titulo: "Catálogo de Parceiros",
        conceito: "SELECT",
        enunciado: "O painel inicial apagou a lista de unidades. Recupere apenas o nome (restaurante) e a categoria de todos os restaurantes cadastrados.",
        queryEsperada: "SELECT restaurante, categoria FROM restaurantes;",
        dica: "Use SELECT restaurante, categoria FROM restaurantes; para retornar apenas essas colunas."
    },
    {
        nivel: 1,
        id: 2,
        titulo: "Filtro de Hambúrgueres",
        conceito: "WHERE",
        enunciado: "Localize os registros da tabela restaurantes cuja categoria seja exatamente 'Hambúrguer'. Exiba restaurante e categoria.",
        queryEsperada: "SELECT restaurante, categoria FROM restaurantes WHERE categoria = 'Hambúrguer';",
        dica: "Filtre textos usando aspas simples: WHERE categoria = 'Hambúrguer'."
    },
    {
        nivel: 1,
        id: 3,
        titulo: "Pedidos de Alto Valor",
        conceito: "WHERE + ORDER BY",
        enunciado: "Liste cliente e valor da tabela pedidos_novo para pedidos com valor maior ou igual a 50, ordenados do maior valor para o menor.",
        queryEsperada: "SELECT cliente, valor FROM pedidos_novo WHERE valor >= 50 ORDER BY valor DESC;",
        dica: "Use WHERE valor >= 50 e finalize com ORDER BY valor DESC."
    },
    {
        nivel: 1,
        id: 4,
        titulo: "Top 3 Maiores Pedidos",
        conceito: "ORDER BY + LIMIT",
        enunciado: "Exiba id_pedido, cliente e valor dos 3 pedidos com maior valor na tabela pedidos_novo.",
        queryEsperada: "SELECT id_pedido, cliente, valor FROM pedidos_novo ORDER BY valor DESC LIMIT 3;",
        dica: "Ordene por valor DESC e aplique LIMIT 3 no final."
    },

    // --- NÍVEL 02: AUDITORIA ---
    {
        nivel: 2,
        id: 5,
        titulo: "Contagem de Pedidos",
        conceito: "COUNT",
        enunciado: "Conte quantos registros existem na tabela pedidos_novo e nomeie a coluna resultante como total_pedidos.",
        queryEsperada: "SELECT COUNT(*) AS total_pedidos FROM pedidos_novo;",
        dica: "Utilize SELECT COUNT(*) AS total_pedidos FROM pedidos_novo;."
    },
    {
        nivel: 2,
        id: 6,
        titulo: "Volume por Restaurante",
        conceito: "SUM + GROUP BY",
        enunciado: "Calcule a soma de valor por id_restaurante na tabela pedidos_novo. Exiba id_restaurante e total_vendas.",
        queryEsperada: "SELECT id_restaurante, SUM(valor) AS total_vendas FROM pedidos_novo GROUP BY id_restaurante;",
        dica: "Combine SUM(valor) AS total_vendas com GROUP BY id_restaurante."
    },
    {
        nivel: 2,
        id: 7,
        titulo: "Categorias em Destaque",
        conceito: "GROUP BY + HAVING",
        enunciado: "Liste categoria e a quantidade de restaurantes (qtd) apenas das categorias que possuem 2 ou mais restaurantes cadastrados.",
        queryEsperada: "SELECT categoria, COUNT(*) AS qtd FROM restaurantes GROUP BY categoria HAVING COUNT(*) >= 2;",
        dica: "Agrupe por categoria e filtre os grupos com HAVING COUNT(*) >= 2."
    },
    {
        nivel: 2,
        id: 8,
        titulo: "Ticket Médio por Cliente",
        conceito: "AVG + GROUP BY",
        enunciado: "Calcule o valor médio dos pedidos (media_valor) para cada cliente na tabela pedidos_novo, ordenando por media_valor DESC.",
        queryEsperada: "SELECT cliente, AVG(valor) AS media_valor FROM pedidos_novo GROUP BY cliente ORDER BY media_valor DESC;",
        dica: "Use AVG(valor) AS media_valor, GROUP BY cliente e ORDER BY media_valor DESC."
    },

    // --- NÍVEL 03: RESTAURAÇÃO ---
    {
        nivel: 3,
        id: 9,
        titulo: "Pedidos com Nome da Loja",
        conceito: "INNER JOIN",
        enunciado: "Relacione pedidos_novo e restaurantes por id_restaurante para exibir id_pedido, cliente, restaurante e valor.",
        queryEsperada: "SELECT pedidos_novo.id_pedido, pedidos_novo.cliente, restaurantes.restaurante, pedidos_novo.valor FROM pedidos_novo INNER JOIN restaurantes ON pedidos_novo.id_restaurante = restaurantes.id_restaurante;",
        dica: "Faça INNER JOIN restaurantes ON pedidos_novo.id_restaurante = restaurantes.id_restaurante."
    },
    {
        nivel: 3,
        id: 10,
        titulo: "Lojas Sem Pedidos",
        conceito: "LEFT JOIN",
        enunciado: "Liste o nome (restaurante) de todos os restaurantes que ainda não possuem nenhum pedido em pedidos_novo.",
        queryEsperada: "SELECT restaurantes.restaurante FROM restaurantes LEFT JOIN pedidos_novo ON restaurantes.id_restaurante = pedidos_novo.id_restaurante WHERE pedidos_novo.id_pedido IS NULL;",
        dica: "Use LEFT JOIN e filtre onde pedidos_novo.id_pedido IS NULL."
    },
    {
        nivel: 3,
        id: 11,
        titulo: "Categorias Ativas em Pedidos",
        conceito: "DISTINCT + JOIN",
        enunciado: "Liste sem duplicidades (DISTINCT) a categoria dos restaurantes que já receberam pedidos na tabela pedidos_novo.",
        queryEsperada: "SELECT DISTINCT restaurantes.categoria FROM restaurantes INNER JOIN pedidos_novo ON restaurantes.id_restaurante = pedidos_novo.id_restaurante;",
        dica: "Use SELECT DISTINCT restaurantes.categoria após o INNER JOIN."
    },
    {
        nivel: 3,
        id: 12,
        titulo: "Restauração do Núcleo",
        conceito: "SUBQUERY",
        enunciado: "Para concluir a restauração, exiba cliente e valor dos pedidos em pedidos_novo com valor acima da média geral de valor.",
        queryEsperada: "SELECT cliente, valor FROM pedidos_novo WHERE valor > (SELECT AVG(valor) FROM pedidos_novo);",
        dica: "Compare valor com uma subconsulta: WHERE valor > (SELECT AVG(valor) FROM pedidos_novo)."
    }
];

// ============================================================================
// 2. ESTADO GLOBAL DA APLICAÇÃO
// ============================================================================
let db = null;
let sqlScriptInicial = SQL_SEED_INICIAL;
let indiceDesafioAtual = 0;
let tentativasRestantes = 3;
let desafioConcluido = false;

// ============================================================================
// 3. REFERÊNCIAS DO DOM
// ============================================================================
const dom = {};

function mapearElementosDOM() {
    dom.nivelAtual = document.getElementById("nivel-atual");
    dom.nomeMissao = document.getElementById("nome-missao");
    dom.tagMissao = document.getElementById("tag-missao");
    dom.conceitoDesafio = document.getElementById("conceito-desafio");
    dom.tituloDesafio = document.getElementById("titulo-desafio");
    dom.enunciadoDesafio = document.getElementById("enunciado-desafio");
    dom.levelCards = Array.from(document.querySelectorAll(".level-card"));

    dom.sqlInput = document.getElementById("sql-input");
    dom.btnDica = document.getElementById("btn-dica");
    dom.btnExecutar = document.getElementById("btn-executar");
    dom.btnProximo = document.getElementById("btn-proximo");

    dom.resultadoTabela = document.getElementById("resultado-tabela");
    dom.tentativasRestantes = document.getElementById("tentativas-restantes");
    dom.mensagemFeedback = document.getElementById("mensagem-feedback");
    dom.areaDica = document.getElementById("area-dica");

    dom.modalRegras = document.getElementById("modal-regras");
    dom.btnAbrirRegras = document.getElementById("btn-abrir-regras");
    dom.btnFecharRegras = document.getElementById("btn-fechar-regras");
    dom.btnConfirmarRegras = document.getElementById("btn-confirmar-regras");
}

// ============================================================================
// 4. INICIALIZAÇÃO DO SQL.JS E BANCO DE DADOS
// ============================================================================
async function inicializarBancoDeDados() {
    try {
        exibirFeedback("Carregando motor SQLite e restaurando dados do sistema...", "info");

        const SQL = await initSqlJs({
            locateFile: (file) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
        });

        try {
            const response = await fetch("database.sql", { cache: "no-store" });
            if (response.ok) {
                const textoExterno = (await response.text()).trim();
                if (textoExterno.length > 0) {
                    sqlScriptInicial = textoExterno;
                }
            }
        } catch (_) {
            // Usa SQL_SEED_INICIAL caso database.sql não exista
        }

        db = new SQL.Database();
        db.run(sqlScriptInicial);

        carregarDesafio(0);
    } catch (erro) {
        console.error("Falha na inicialização:", erro);
        exibirFeedback(`Erro crítico ao iniciar o banco de dados: ${erro.message}`, "erro");
    }
}

function resetarEstadoBanco() {
    if (!db || !sqlScriptInicial) return;
    try {
        const res = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';");
        if (res.length > 0) {
            res[0].values.forEach(([tableName]) => {
                db.run(`DROP TABLE IF EXISTS "${tableName}";`);
            });
        }
        db.run(sqlScriptInicial);
    } catch (e) {
        console.warn("Aviso ao resetar tabelas:", e);
    }
}

// ============================================================================
// 5. GERENCIAMENTO DE DESAFIOS E PROGRESSÃO
// ============================================================================
function atualizarNivelUI(nivel) {
    const meta = NIVEIS_META[nivel] || NIVEIS_META[1];

    if (dom.nivelAtual) dom.nivelAtual.textContent = meta.numero;
    if (dom.nomeMissao) dom.nomeMissao.textContent = meta.missao;
    if (dom.tagMissao) dom.tagMissao.textContent = meta.tag;

    dom.levelCards.forEach((card) => {
        card.classList.toggle("active", Number(card.dataset.level) === nivel);
    });
}

function carregarDesafio(indice) {
    indiceDesafioAtual = indice;
    const desafio = desafios[indiceDesafioAtual];
    tentativasRestantes = 3;
    desafioConcluido = false;

    atualizarNivelUI(desafio.nivel);

    if (dom.conceitoDesafio) dom.conceitoDesafio.textContent = desafio.conceito;
    if (dom.tituloDesafio) dom.tituloDesafio.textContent = desafio.titulo;
    if (dom.enunciadoDesafio) dom.enunciadoDesafio.textContent = desafio.enunciado;

    atualizarContadorTentativas();

    if (dom.sqlInput) {
        dom.sqlInput.value = "";
        dom.sqlInput.disabled = false;
        dom.sqlInput.focus();
    }

    if (dom.btnExecutar) dom.btnExecutar.disabled = false;
    if (dom.btnProximo) dom.btnProximo.hidden = true;
    if (dom.resultadoTabela) {
        dom.resultadoTabela.innerHTML = "<p>Nenhum resultado disponível.</p>";
    }

    ocultarDica();
    exibirFeedback(`Desafio ${indice + 1} de ${desafios.length} carregado. Aguardando comando SQL...`, "info");
}

function selecionarNivel(nivelDesejado) {
    const idx = desafios.findIndex((d) => d.nivel === nivelDesejado);
    if (idx !== -1) {
        resetarEstadoBanco();
        carregarDesafio(idx);
        exibirFeedback(`Nível 0${nivelDesejado} selecionado.`, "info");
    }
}

function reiniciarDesafioAtual() {
    exibirFeedback("Suas 3 tentativas acabaram. Reiniciando o desafio...", "erro");
    resetarEstadoBanco();

    setTimeout(() => {
        carregarDesafio(indiceDesafioAtual);
        exibirFeedback("Desafio reiniciado. Consulte a dica para avançar.", "info");
        exibirDica();
    }, 1200);
}

function avancarDesafio() {
    const nivelAnterior = desafios[indiceDesafioAtual].nivel;

    if (indiceDesafioAtual + 1 < desafios.length) {
        const proximoIndice = indiceDesafioAtual + 1;
        const proximoNivel = desafios[proximoIndice].nivel;

        carregarDesafio(proximoIndice);

        if (proximoNivel > nivelAnterior) {
            exibirFeedback(`Nível 0${proximoNivel} (${NIVEIS_META[proximoNivel].missao}) desbloqueado!`, "sucesso");
        }
    } else {
        finalizarJogo();
    }
}

function finalizarJogo() {
    desafioConcluido = true;
    if (dom.btnExecutar) dom.btnExecutar.disabled = true;
    if (dom.btnProximo) dom.btnProximo.hidden = true;
    if (dom.sqlInput) dom.sqlInput.disabled = true;

    exibirFeedback(
        "Sistema restaurado! Você concluiu todos os 12 desafios do SQL Burger.",
        "sucesso"
    );
}

// ============================================================================
// 6. EXECUÇÃO E VALIDAÇÃO DE QUERIES SQL
// ============================================================================
function executarQueryJogador() {
    if (!db || desafioConcluido) return;

    const queryUsuario = dom.sqlInput ? dom.sqlInput.value.trim() : "";

    if (!queryUsuario) {
        exibirFeedback("Digite um comando SQL antes de executar.", "aviso");
        return;
    }

    const desafioAtual = desafios[indiceDesafioAtual];

    try {
        const resultadoUsuario = db.exec(queryUsuario);
        renderizarTabela(resultadoUsuario);

        resetarEstadoBanco();
        const resultadoEsperado = db.exec(desafioAtual.queryEsperada);

        if (compararResultadosSQL(resultadoUsuario, resultadoEsperado)) {
            tratarAcerto(desafioAtual);
        } else {
            tratarErro("A consulta foi executada, mas o resultado não corresponde ao esperado.");
        }
    } catch (erroSQL) {
        resetarEstadoBanco();
        if (dom.resultadoTabela) {
            dom.resultadoTabela.innerHTML = `<p class="erro-sql">Erro SQL: ${escaparHTML(erroSQL.message)}</p>`;
        }
        tratarErro(`Erro de execução SQL: ${erroSQL.message}`);
    }
}

function compararResultadosSQL(resUsuario, resEsperado) {
    if (resUsuario.length === 0 && resEsperado.length === 0) return true;
    if (resUsuario.length !== resEsperado.length) return false;

    for (let i = 0; i < resEsperado.length; i++) {
        const tabelaUser = resUsuario[i];
        const tabelaEsp = resEsperado[i];

        if (tabelaUser.columns.length !== tabelaEsp.columns.length) return false;

        for (let c = 0; c < tabelaEsp.columns.length; c++) {
            const colUser = String(tabelaUser.columns[c]).trim().toLowerCase();
            const colEsp = String(tabelaEsp.columns[c]).trim().toLowerCase();
            if (colUser !== colEsp) return false;
        }

        if (tabelaUser.values.length !== tabelaEsp.values.length) return false;

        for (let r = 0; r < tabelaEsp.values.length; r++) {
            const linhaUser = tabelaUser.values[r];
            const linhaEsp = tabelaEsp.values[r];

            for (let c = 0; c < linhaEsp.length; c++) {
                if (!valoresIguais(linhaUser[c], linhaEsp[c])) return false;
            }
        }
    }

    return true;
}

function valoresIguais(valA, valB) {
    if (valA === null && valB === null) return true;
    if (valA === null || valB === null) return false;

    if (typeof valA === "number" && typeof valB === "number") {
        return Math.abs(valA - valB) < 0.001;
    }

    return String(valA).trim() === String(valB).trim();
}

function tratarAcerto(desafio) {
    desafioConcluido = true;
    exibirFeedback(`Consulta validada! Desafio "${desafio.titulo}" concluído.`, "sucesso");

    if (dom.btnExecutar) dom.btnExecutar.disabled = true;

    if (indiceDesafioAtual + 1 < desafios.length) {
        if (dom.btnProximo) {
            dom.btnProximo.hidden = false;
            dom.btnProximo.focus();
        } else {
            setTimeout(avancarDesafio, 1500);
        }
    } else {
        finalizarJogo();
    }
}

function tratarErro(motivo) {
    tentativasRestantes--;
    atualizarContadorTentativas();

    if (tentativasRestantes > 0) {
        exibirFeedback(`${motivo} Tentativas restantes: ${tentativasRestantes}.`, "erro");
    } else {
        reiniciarDesafioAtual();
    }
}

// ============================================================================
// 7. RENDERIZAÇÃO DA TABELA, DICA E FEEDBACK VISUAL
// ============================================================================
function renderizarTabela(resultados) {
    if (!dom.resultadoTabela) return;

    if (!resultados || resultados.length === 0) {
        dom.resultadoTabela.innerHTML = "<p>Comando executado. Nenhum registro retornado.</p>";
        return;
    }

    const { columns, values } = resultados[0];

    let html = '<table class="tabela-sql"><thead><tr>';
    columns.forEach((col) => {
        html += `<th>${escaparHTML(String(col))}</th>`;
    });
    html += "</tr></thead><tbody>";

    if (values.length === 0) {
        html += `<tr><td colspan="${columns.length}">0 linhas retornadas</td></tr>`;
    } else {
        values.forEach((linha) => {
            html += "<tr>";
            linha.forEach((celula) => {
                const valorFormatado = celula === null ? "<em>NULL</em>" : escaparHTML(String(celula));
                html += `<td>${valorFormatado}</td>`;
            });
            html += "</tr>";
        });
    }

    html += "</tbody></table>";
    dom.resultadoTabela.innerHTML = html;
}

function atualizarContadorTentativas() {
    if (dom.tentativasRestantes) {
        dom.tentativasRestantes.textContent = String(tentativasRestantes);
    }
}

function exibirFeedback(mensagem, tipo = "info") {
    if (!dom.mensagemFeedback) return;
    dom.mensagemFeedback.textContent = mensagem;
    dom.mensagemFeedback.className = `feedback-message feedback-${tipo}`;
}

function exibirDica() {
    if (!dom.areaDica) return;
    const desafioAtual = desafios[indiceDesafioAtual];
    if (!desafioAtual) return;

    dom.areaDica.textContent = `Dica: ${desafioAtual.dica}`;
    dom.areaDica.hidden = false;
}

function ocultarDica() {
    if (!dom.areaDica) return;
    dom.areaDica.hidden = true;
    dom.areaDica.textContent = "";
}

function alternarDica() {
    if (!dom.areaDica) return;
    if (dom.areaDica.hidden) {
        exibirDica();
    } else {
        ocultarDica();
    }
}

function escaparHTML(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
}

// ============================================================================
// 8. CONTROLE DO MODAL DE REGRAS E EVENT LISTENERS
// ============================================================================
function abrirModalRegras() {
    if (dom.modalRegras) {
        dom.modalRegras.hidden = false;
    }
}

function fecharModalRegras() {
    if (dom.modalRegras) {
        dom.modalRegras.hidden = true;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    mapearElementosDOM();

    if (dom.btnExecutar) {
        dom.btnExecutar.addEventListener("click", executarQueryJogador);
    }

    if (dom.btnProximo) {
        dom.btnProximo.addEventListener("click", avancarDesafio);
    }

    if (dom.btnDica) {
        dom.btnDica.addEventListener("click", alternarDica);
    }

    if (dom.btnAbrirRegras) {
        dom.btnAbrirRegras.addEventListener("click", abrirModalRegras);
    }

    if (dom.btnFecharRegras) {
        dom.btnFecharRegras.addEventListener("click", fecharModalRegras);
    }

    if (dom.btnConfirmarRegras) {
        dom.btnConfirmarRegras.addEventListener("click", fecharModalRegras);
    }

    if (dom.modalRegras) {
        dom.modalRegras.addEventListener("click", (evento) => {
            if (evento.target === dom.modalRegras) {
                fecharModalRegras();
            }
        });
    }

    dom.levelCards.forEach((card) => {
        card.addEventListener("click", () => {
            const nivel = Number(card.dataset.level);
            if (nivel) {
                selecionarNivel(nivel);
            }
        });
    });

    if (dom.sqlInput) {
        dom.sqlInput.addEventListener("keydown", (evento) => {
            if ((evento.ctrlKey || evento.metaKey) && evento.key === "Enter") {
                evento.preventDefault();
                executarQueryJogador();
            }
        });
    }

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && dom.modalRegras && !dom.modalRegras.hidden) {
            fecharModalRegras();
        }
    });

    inicializarBancoDeDados();
});