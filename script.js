/**
 * SQL Burger: O Bug do Sistema
 * Motor principal de execução SQLite via WebAssembly (SQL.js),
 * validação de resultados, sistema de tentativas e progressão de níveis.
 */

// ============================================================================
// 1. DADOS DE NÍVEIS, BANCO INICIAL E DESAFIOS
// ============================================================================
const INFO_NIVEIS = {
    1: {
        numeroFormatado: "01",
        tag: "NÍVEL 01",
        nomeMissao: "RECUPERAÇÃO"
    },
    2: {
        numeroFormatado: "02",
        tag: "NÍVEL 02",
        nomeMissao: "AUDITORIA"
    },
    3: {
        numeroFormatado: "03",
        tag: "NÍVEL 03",
        nomeMissao: "RESTAURAÇÃO"
    }
};

// Script SQLite inicial compatível com as tabelas 'restaurantes' e 'pedidos_novo' do HTML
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
    // --- NÍVEL 01: RECUPERAÇÃO (SELECT, WHERE, ORDER BY, LIMIT) ---
    {
        nivel: 1,
        id: 1,
        titulo: "Catálogo de Parceiros",
        conceito: "SELECT",
        enunciado: "O painel inicial apagou a lista de unidades. Recupere apenas o nome (restaurante) e a categoria de todos os restaurantes cadastrados.",
        queryEsperada: "SELECT restaurante, categoria FROM restaurantes;",
        dica: "Use SELECT restaurante, categoria FROM restaurantes; para retornar apenas essas duas colunas."
    },
    {
        nivel: 1,
        id: 2,
        titulo: "Filtro de Hambúrgueres",
        conceito: "WHERE",
        enunciado: "Localize os registros da tabela restaurantes cuja categoria seja exatamente 'Hambúrguer'. Retorne restaurante e categoria.",
        queryEsperada: "SELECT restaurante, categoria FROM restaurantes WHERE categoria = 'Hambúrguer';",
        dica: "Filtre textos com aspas simples: WHERE categoria = 'Hambúrguer'."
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
        dica: "Ordene por valor DESC e aplique LIMIT 3 ao final da consulta."
    },

    // --- NÍVEL 02: AUDITORIA (COUNT, SUM, GROUP BY, HAVING) ---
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
        enunciado: "Calcule o total vendido (soma de valor) por id_restaurante na tabela pedidos_novo. Exiba id_restaurante e total_vendas.",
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
        dica: "Agrupe por categoria e filtre o grupo com HAVING COUNT(*) >= 2."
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

    // --- NÍVEL 03: RESTAURAÇÃO (JOIN, LEFT JOIN, DISTINCT, SUBQUERY) ---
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
// 3. REFERÊNCIAS DO DOM (ALINHADAS COM O HTML)
// ============================================================================
const elNivelAtual = document.getElementById("nivel-atual");
const elNomeMissao = document.getElementById("nome-missao");
const elTagMissao = document.getElementById("tag-missao");
const elConceitoDesafio = document.getElementById("conceito-desafio");
const elTituloDesafio = document.getElementById("titulo-desafio");
const elEnunciadoDesafio = document.getElementById("enunciado-desafio");
const elLevelCards = Array.from(document.querySelectorAll(".level-card"));

const elSqlInput = document.getElementById("sql-input");
const elBtnDica = document.getElementById("btn-dica");
const elBtnExecutar = document.getElementById("btn-executar");
const elBtnProximo = document.getElementById("btn-proximo");

const elResultadoTabela = document.getElementById("resultado-tabela");
const elTentativasRestantes = document.getElementById("tentativas-restantes");
const elMensagemFeedback = document.getElementById("mensagem-feedback");
const elAreaDica = document.getElementById("area-dica");

const elModalRegras = document.getElementById("modal-regras");
const elBtnAbrirRegras = document.getElementById("btn-abrir-regras");
const elBtnFecharRegras = document.getElementById("btn-fechar-regras");
const elBtnConfirmarRegras = document.getElementById("btn-confirmar-regras");

// ============================================================================
// 4. INICIALIZAÇÃO DO SQL.JS E BANCO DE DADOS
// ============================================================================
async function inicializarBancoDeDados() {
    try {
        exibirFeedback("Carregando motor SQLite e restaurando dados do sistema...", "info");

        const SQL = await initSqlJs({
            locateFile: (file) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
        });

        // Tenta carregar database.sql externo se existir; caso contrário, usa SQL_SEED_INICIAL
        try {
            const response = await fetch("database.sql", { cache: "no-store" });
            if (response.ok) {
                const textoExterno = (await response.text()).trim();
                if (textoExterno.length > 0) {
                    sqlScriptInicial = textoExterno;
                }
            }
        } catch (_) {
            // Ambiente local sem database.sql: mantém SQL_SEED_INICIAL
        }

        db = new SQL.Database();
        db.run(sqlScriptInicial);

        carregarDesafio(0);
        exibirFeedback("Sistema pronto. Digite sua consulta SQL e clique em EXECUTAR CONSULTA.", "info");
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
function atualizarIndicadoresNivel(nivel) {
    const info = INFO_NIVEIS[nivel] || INFO_NIVEIS[1];

    if (elNivelAtual) elNivelAtual.textContent = info.numeroFormatado;
    if (elNomeMissao) elNomeMissao.textContent = info.nomeMissao;
    if (elTagMissao) elTagMissao.textContent = info.tag;

    elLevelCards.forEach((card) => {
        const cardNivel = Number(card.dataset.level);
        card.classList.toggle("active", cardNivel === nivel);
    });
}

function carregarDesafio(indice) {
    indiceDesafioAtual = indice;
    const desafio = desafios[indiceDesafioAtual];
    tentativasRestantes = 3;
    desafioConcluido = false;

    atualizarIndicadoresNivel(desafio.nivel);

    if (elConceitoDesafio) elConceitoDesafio.textContent = desafio.conceito;
    if (elTituloDesafio) elTituloDesafio.textContent = desafio.titulo;
    if (elEnunciadoDesafio) elEnunciadoDesafio.textContent = desafio.enunciado;

    atualizarContadorTentativas();

    if (elSqlInput) {
        elSqlInput.value = "";
        elSqlInput.disabled = false;
        elSqlInput.focus();
    }

    if (elBtnExecutar) elBtnExecutar.disabled = false;
    if (elBtnProximo) elBtnProximo.hidden = true;
    if (elResultadoTabela) {
        elResultadoTabela.innerHTML = "<p>Nenhum resultado disponível.</p>";
    }

    ocultarDica();
    exibirFeedback(`Desafio ${indice + 1} de ${desafios.length} carregado. Aguardando comando SQL...`, "info");
}

function selecionarNivel(nivelDesejado) {
    const primeiroIndiceDoNivel = desafios.findIndex((d) => d.nivel === nivelDesejado);
    if (primeiroIndiceDoNivel !== -1) {
        resetarEstadoBanco();
        carregarDesafio(primeiroIndiceDoNivel);
        exibirFeedback(`Alternado para o Nível 0${nivelDesejado}.`, "info");
    }
}

function reiniciarDesafioAtual() {
    exibirFeedback("Suas 3 tentativas acabaram. Reiniciando o desafio e restaurando os dados...", "erro");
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
            exibirFeedback(`Nível 0${proximoNivel} (${INFO_NIVEIS[proximoNivel].nomeMissao}) desbloqueado!`, "sucesso");
        }
    } else {
        finalizarJogo();
    }
}

function finalizarJogo() {
    desafioConcluido = true;
    if (elBtnExecutar) elBtnExecutar.disabled = true;
    if (elBtnProximo) elBtnProximo.hidden = true;
    if (elSqlInput) elSqlInput.disabled = true;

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

    const queryUsuario = elSqlInput ? elSqlInput.value.trim() : "";

    if (!queryUsuario) {
        exibirFeedback("Digite um comando SQL antes de executar.", "aviso");
        return;
    }

    const desafioAtual = desafios[indiceDesafioAtual];

    try {
        // Garante que uma eventual query anterior não deixe sujeira antes de avaliar o gabarito
        const resultadoUsuario = db.exec(queryUsuario);
        renderizarTabela(resultadoUsuario);

        resetarEstadoBanco();
        const resultadoEsperado = db.exec(desafioAtual.queryEsperada);

        const acertou = compararResultadosSQL(resultadoUsuario, resultadoEsperado);

        if (acertou) {
            tratarAcerto(desafioAtual);
        } else {
            tratarErro("A consulta foi executada, mas o resultado não corresponde ao esperado.");
        }
    } catch (erroSQL) {
        resetarEstadoBanco();
        if (elResultadoTabela) {
            elResultadoTabela.innerHTML = `<p class="erro-sql">Erro SQL: ${escaparHTML(erroSQL.message)}</p>`;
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

        if (tabelaUser.columns.length !== tabelaEsp.columns.length) {
            return false;
        }

        for (let c = 0; c < tabelaEsp.columns.length; c++) {
            const colUser = String(tabelaUser.columns[c]).trim().toLowerCase();
            const colEsp = String(tabelaEsp.columns[c]).trim().toLowerCase();
            if (colUser !== colEsp) {
                return false;
            }
        }

        if (tabelaUser.values.length !== tabelaEsp.values.length) {
            return false;
        }

        for (let r = 0; r < tabelaEsp.values.length; r++) {
            const linhaUser = tabelaUser.values[r];
            const linhaEsp = tabelaEsp.values[r];

            for (let c = 0; c < linhaEsp.length; c++) {
                if (!valoresIguais(linhaUser[c], linhaEsp[c])) {
                    return false;
                }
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

    if (elBtnExecutar) elBtnExecutar.disabled = true;

    if (indiceDesafioAtual + 1 < desafios.length) {
        if (elBtnProximo) {
            elBtnProximo.hidden = false;
            elBtnProximo.focus();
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
        exibirFeedback(
            `${motivo} Tentativas restantes: ${tentativasRestantes}.`,
            "erro"
        );
    } else {
        reiniciarDesafioAtual();
    }
}

// ============================================================================
// 7. RENDERIZAÇÃO DA TABELA, DICA E FEEDBACK VISUAL
// ============================================================================
function renderizarTabela(resultados) {
    if (!elResultadoTabela) return;

    if (!resultados || resultados.length === 0) {
        elResultadoTabela.innerHTML = "<p>Comando executado. Nenhum registro retornado.</p>";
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
    elResultadoTabela.innerHTML = html;
}

function atualizarContadorTentativas() {
    if (elTentativasRestantes) {
        elTentativasRestantes.textContent = String(tentativasRestantes);
    }
}

function exibirFeedback(mensagem, tipo = "info") {
    if (!elMensagemFeedback) return;
    elMensagemFeedback.textContent = mensagem;
    elMensagemFeedback.className = `feedback-message feedback-${tipo}`;
}

function exibirDica() {
    if (!elAreaDica) return;
    const dicaAtual = desafios[indiceDesafioAtual].dica;
    elAreaDica.textContent = `Dica: ${dicaAtual}`;
    elAreaDica.hidden = false;
}

function alternarDica() {
    if (!elAreaDica) return;
    if (elAreaDica.hidden) {
        exibirDica();
    } else {
        ocultarDica();
    }
}

function ocultarDica() {
    if (!elAreaDica) return;
    elAreaDica.hidden = true;
    elAreaDica.textContent = "";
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
    if (elModalRegras) {
        elModalRegras.hidden = false;
    }
}

function fecharModalRegras() {
    if (elModalRegras) {
        elModalRegras.hidden = true;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if (elBtnExecutar) {
        elBtnExecutar.addEventListener("click", executarQueryJogador);
    }

    if (elBtnProximo) {
        elBtnProximo.addEventListener("click", avancarDesafio);
    }

    if (elBtnDica) {
        elBtnDica.addEventListener("click", alternarDica);
    }

    if (elBtnAbrirRegras) {
        elBtnAbrirRegras.addEventListener("click", abrirModalRegras);
    }

    if (elBtnFecharRegras) {
        elBtnFecharRegras.addEventListener("click", fecharModalRegras);
    }

    if (elBtnConfirmarRegras) {
        elBtnConfirmarRegras.addEventListener("click", fecharModalRegras);
    }

    if (elModalRegras) {
        elModalRegras.addEventListener("click", (evento) => {
            if (evento.target === elModalRegras) {
                fecharModalRegras();
            }
        });
    }

    elLevelCards.forEach((card) => {
        card.addEventListener("click", () => {
            const nivel = Number(card.dataset.level);
            if (nivel) {
                selecionarNivel(nivel);
            }
        });
    });

    if (elSqlInput) {
        elSqlInput.addEventListener("keydown", (evento) => {
            if ((evento.ctrlKey || evento.metaKey) && evento.key === "Enter") {
                evento.preventDefault();
                executarQueryJogador();
            }
        });
    }

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && elModalRegras && !elModalRegras.hidden) {
            fecharModalRegras();
        }
    });

    inicializarBancoDeDados();
});