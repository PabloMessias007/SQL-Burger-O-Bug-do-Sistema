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
    id_restaurante INTEGER NOT NULL,
    cliente TEXT NOT NULL,
    valor INTEGER NOT NULL
);

INSERT INTO restaurantes (id_restaurante, restaurante, categoria) VALUES
    (1, 'SQL Burger Matriz', 'Hamburgueria'),
    (2, 'Byte Pizza', 'Pizzaria'),
    (3, 'Query Sushi', 'Japonesa'),
    (4, 'Chapa Quente', 'Hamburgueria'),
    (5, 'Massa & Codigo', 'Italiana'),
    (6, 'Taco Bug', 'Mexicana');

INSERT INTO pedidos_novo (id_pedido, id_restaurante, cliente, valor) VALUES
    (1, 1, 'Ana Silva', 42),
    (2, 1, 'Bruno Costa', 85),
    (3, 2, 'Carla Mendes', 110),
    (4, 3, 'Diego Rocha', 145),
    (5, 1, 'Ana Silva', 38),
    (6, 4, 'Elena Dias', 29),
    (7, 2, 'Felipe Lima', 95),
    (8, 3, 'Gabriela Souza', 180),
    (9, 5, 'Henrique Alves', 76),
    (10, 1, 'Julia Martins', 64),
    (11, 4, 'Bruno Costa', 35),
    (12, 2, 'Lucas Ferreira', 125),
    (13, 3, 'Carla Mendes', 160),
    (14, 5, 'Mariana Castro', 58),
    (15, 1, 'Pedro Oliveira', 90);
`;

const desafiosNivel1 = [
    {
        nivel: 1,
        id: 1,
        titulo: "Catálogo de Parceiros",
        conceito: "SELECT",
        enunciado: "O painel inicial apagou a lista de unidades. Recupere apenas o nome (restaurante) e a categoria de todos os restaurantes cadastrados.",
        queryEsperada: "SELECT restaurante, categoria FROM restaurantes;",
        dica: "Informe apenas as duas colunas desejadas separadas por vírgula após o comando de seleção."
    },
    {
        nivel: 1,
        id: 2,
        titulo: "Filtro de Hamburguerias",
        conceito: "WHERE",
        enunciado: "Localize os registros da tabela restaurantes cuja categoria seja exatamente 'Hamburgueria'. Exiba restaurante e categoria.",
        queryEsperada: "SELECT restaurante, categoria FROM restaurantes WHERE categoria = 'Hamburgueria';",
        dica: "Aplique uma condição de igualdade sobre a coluna de categoria usando aspas simples."
    },
    {
        nivel: 1,
        id: 3,
        titulo: "Pedidos de Alto Valor",
        conceito: "ORDER BY",
        enunciado: "Liste cliente e valor da tabela pedidos_novo para pedidos com valor maior ou igual a 100, ordenados do maior valor para o menor.",
        queryEsperada: "SELECT cliente, valor FROM pedidos_novo WHERE valor >= 100 ORDER BY valor DESC;",
        dica: "Filtre os valores mínimos e utilize ordenação decrescente ao final da consulta."
    },
    {
        nivel: 1,
        id: 4,
        titulo: "Top 3 Maiores Pedidos",
        conceito: "LIMIT",
        enunciado: "Exiba id_pedido, cliente e valor dos 3 pedidos com maior valor na tabela pedidos_novo.",
        queryEsperada: "SELECT id_pedido, cliente, valor FROM pedidos_novo ORDER BY valor DESC LIMIT 3;",
        dica: "Ordene do maior para o menor valor e restrinja a quantidade máxima de linhas retornadas."
    }
];

const desafiosNivel2 = [
    {
        nivel: 2,
        id: 5,
        titulo: "Unidades por Categoria",
        conceito: "GROUP BY",
        enunciado: "A gerência precisa saber como a rede está distribuída. Exiba cada categoria de restaurante e a quantidade total de unidades cadastradas em cada uma (use o apelido total_unidades), em ordem alfabética de categoria.",
        queryEsperada: "SELECT categoria, COUNT(*) AS total_unidades FROM restaurantes GROUP BY categoria ORDER BY categoria;",
        dica: "Agrupe os registros pela coluna de categoria antes de contar quantas linhas pertencem a cada grupo."
    },
    {
        nivel: 2,
        id: 6,
        titulo: "Auditoria dos Pedidos",
        conceito: "COUNT",
        enunciado: "O sistema perdeu a informação sobre o volume total de vendas. Faça uma consulta que conte quantos pedidos estão registrados no banco de dados (use o apelido total_pedidos).",
        queryEsperada: "SELECT COUNT(*) AS total_pedidos FROM pedidos_novo;",
        dica: "Existe uma função de agregação específica para retornar a contagem total de linhas de uma tabela."
    },
    {
        nivel: 2,
        id: 7,
        titulo: "Recuperação do Faturamento",
        conceito: "SUM",
        enunciado: "O fechamento de caixa exige o valor bruto arrecadado na noite. Some todos os valores registrados na tabela pedidos_novo (use o apelido faturamento_total).",
        queryEsperada: "SELECT SUM(valor) AS faturamento_total FROM pedidos_novo;",
        dica: "Aplique uma função de agregação numérica diretamente sobre a coluna que guarda o preço de cada pedido."
    },
    {
        nivel: 2,
        id: 8,
        titulo: "Cálculo do Ticket Médio",
        conceito: "AVG",
        enunciado: "Descubra qual foi o valor médio gasto por pedido na noite, arredondado para 2 casas decimais (use o apelido ticket_medio).",
        queryEsperada: "SELECT ROUND(AVG(valor), 2) AS ticket_medio FROM pedidos_novo;",
        dica: "Combine a função que calcula médias aritméticas com uma função de arredondamento."
    }
];

const desafiosNivel3 = [
    {
        nivel: 3,
        id: 9,
        titulo: "Identificação dos Restaurantes",
        conceito: "JOIN",
        enunciado: "O relatório cruzado saiu do ar. Exiba o número do pedido (id_pedido), o nome do cliente e o nome do restaurante responsável por cada pedido realizado.",
        queryEsperada: "SELECT pedidos_novo.id_pedido, pedidos_novo.cliente, restaurantes.restaurante FROM pedidos_novo JOIN restaurantes ON pedidos_novo.id_restaurante = restaurantes.id_restaurante;",
        dica: "Conecte as duas tabelas usando a chave que aparece em ambas."
    },
    {
        nivel: 3,
        id: 10,
        titulo: "Categorias Ativas na Noite",
        conceito: "DISTINCT",
        enunciado: "Nem toda categoria cadastrada teve movimento hoje. Liste, sem repetições e em ordem alfabética, apenas as categorias dos restaurantes que realmente receberam pedidos.",
        queryEsperada: "SELECT DISTINCT restaurantes.categoria FROM restaurantes JOIN pedidos_novo ON restaurantes.id_restaurante = pedidos_novo.id_restaurante ORDER BY restaurantes.categoria;",
        dica: "Cruze os restaurantes com os pedidos realizados e evite que a mesma categoria apareça várias vezes no resultado."
    },
    {
        nivel: 3,
        id: 11,
        titulo: "Auditoria dos Grandes Faturamentos",
        conceito: "HAVING",
        enunciado: "Identifique os restaurantes com faturamento total igual ou superior a 300. Mostre o nome do restaurante e a soma de seus pedidos (use o apelido faturamento_total), do maior para o menor faturamento.",
        queryEsperada: "SELECT restaurantes.restaurante, SUM(pedidos_novo.valor) AS faturamento_total FROM restaurantes JOIN pedidos_novo ON restaurantes.id_restaurante = pedidos_novo.id_restaurante GROUP BY restaurantes.restaurante HAVING SUM(pedidos_novo.valor) >= 300 ORDER BY faturamento_total DESC;",
        dica: "Diferente do WHERE, existe uma cláusula própria para filtrar resultados depois que os valores já foram agrupados e somados."
    },
    {
        nivel: 3,
        id: 12,
        titulo: "Ranking de Volume por Unidade",
        conceito: "ORDER BY",
        enunciado: "Para fechar a auditoria administrativa, liste o nome de cada restaurante que teve vendas e o seu total de pedidos (use o apelido total_pedidos), ordenando do restaurante com mais pedidos para o com menos pedidos.",
        queryEsperada: "SELECT restaurantes.restaurante, COUNT(pedidos_novo.id_pedido) AS total_pedidos FROM restaurantes JOIN pedidos_novo ON restaurantes.id_restaurante = pedidos_novo.id_restaurante GROUP BY restaurantes.restaurante ORDER BY total_pedidos DESC;",
        dica: "Cruze as tabelas, agrupe por unidade para contar os pedidos e defina a ordenação decrescente no final."
    }
];

const desafios = [...desafiosNivel1, ...desafiosNivel2, ...desafiosNivel3];

let db = null;
let sqlScriptInicial = SQL_SEED_INICIAL;
let indiceDesafioAtual = 0;
let tentativasRestantes = 3;
let desafioConcluido = false;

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
                if (textoExterno.length > 0 && !textoExterno.includes("const ")) {
                    sqlScriptInicial = textoExterno;
                }
            }
        } catch (_) {
        }

        db = new SQL.Database();
        db.run(sqlScriptInicial);

        carregarDesafio(0);
    } catch (erro) {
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
    } catch (_) {
    }
}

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
                executarQueryJogador();
            }
        });
    }

    inicializarBancoDeDados();
});