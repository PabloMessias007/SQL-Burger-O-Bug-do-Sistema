/**
 * SQL Burger: O Bug do Sistema
 * Motor principal de execução SQLite via WebAssembly (SQL.js),
 * validação de resultados, sistema de tentativas e progressão de níveis.
 */

// ============================================================================
// 1. BANCO DE DESAFIOS (12 Desafios divididos em 3 Níveis)
// ============================================================================
const desafios = [
    // --- NÍVEL 1: FUNDAMENTOS (SELECT, WHERE, ORDER BY, LIMIT) ---
    {
        nivel: 1,
        id: 1,
        titulo: "O Cardápio Corrompido",
        conceito: "SELECT básico",
        enunciado: "O sistema da cozinha travou! Liste todas as colunas e registros da tabela 'produtos' para verificarmos o que sobrou no cardápio.",
        queryEsperada: "SELECT * FROM produtos;",
        dica: "Use 'SELECT * FROM nome_da_tabela;' para retornar todas as colunas e linhas."
    },
    {
        nivel: 1,
        id: 2,
        titulo: "Preços Inflacionados",
        conceito: "SELECT de colunas específicas e WHERE",
        enunciado: "Um bug alterou os valores! Mostre apenas o 'nome' e o 'preco' dos produtos que custam mais de 30.00.",
        queryEsperada: "SELECT nome, preco FROM produtos WHERE preco > 30;",
        dica: "Especifique as colunas separadas por vírgula após o SELECT e filtre usando 'WHERE preco > 30'."
    },
    {
        nivel: 1,
        id: 3,
        titulo: "Pedidos Pendentes",
        conceito: "WHERE com strings",
        enunciado: "Os clientes estão reclamando da demora. Liste todos os dados da tabela 'pedidos' onde o 'status' seja igual a 'Pendente'.",
        queryEsperada: "SELECT * FROM pedidos WHERE status = 'Pendente';",
        dica: "Textos em SQL devem estar entre aspas simples: WHERE status = 'Pendente'."
    },
    {
        nivel: 1,
        id: 4,
        titulo: "Os Top 3 Mais Caros",
        conceito: "ORDER BY e LIMIT",
        enunciado: "A gerência quer auditar os itens de luxo. Exiba o 'nome' e o 'preco' dos 3 produtos mais caros, ordenados do maior para o menor preço.",
        queryEsperada: "SELECT nome, preco FROM produtos ORDER BY preco DESC LIMIT 3;",
        dica: "Use 'ORDER BY preco DESC' para ordenar de forma decrescente e 'LIMIT 3' no final."
    },

    // --- NÍVEL 2: AGREGAÇÕES E RELACIONAMENTOS (COUNT, SUM, GROUP BY, JOIN) ---
    {
        nivel: 2,
        id: 5,
        titulo: "Auditoria de Estoque",
        conceito: "COUNT e Alias (AS)",
        enunciado: "Conte quantos produtos existem cadastrados no sistema. Renomeie a coluna de contagem para 'total_produtos'.",
        queryEsperada: "SELECT COUNT(*) AS total_produtos FROM produtos;",
        dica: "Use a função COUNT(*) combinada com 'AS total_produtos'."
    },
    {
        nivel: 2,
        id: 6,
        titulo: "Faturamento por Status",
        conceito: "SUM e GROUP BY",
        enunciado: "Calcule a soma do 'valor_total' agrupada por 'status' na tabela 'pedidos'. Exiba o 'status' e a soma como 'faturamento'.",
        queryEsperada: "SELECT status, SUM(valor_total) AS faturamento FROM pedidos GROUP BY status;",
        dica: "Selecione 'status', aplique SUM(valor_total) AS faturamento e finalize com 'GROUP BY status'."
    },
    {
        nivel: 2,
        id: 7,
        titulo: "Quem Pediu o Quê?",
        conceito: "INNER JOIN",
        enunciado: "O relatório perdeu os nomes dos clientes! Liste o 'id' do pedido (da tabela pedidos) e o 'nome' do cliente (da tabela clientes) fazendo a junção entre 'pedidos' e 'clientes'.",
        queryEsperada: "SELECT pedidos.id, clientes.nome FROM pedidos INNER JOIN clientes ON pedidos.cliente_id = clientes.id;",
        dica: "Conecte as tabelas usando 'INNER JOIN clientes ON pedidos.cliente_id = clientes.id'."
    },
    {
        nivel: 2,
        id: 8,
        titulo: "Categorias Cheias",
        conceito: "GROUP BY e HAVING",
        enunciado: "Liste a 'categoria' e a quantidade de produtos ('qtd') apenas das categorias que possuem mais de 2 produtos cadastrados.",
        queryEsperada: "SELECT categoria, COUNT(*) AS qtd FROM produtos GROUP BY categoria HAVING COUNT(*) > 2;",
        dica: "Use 'GROUP BY categoria' e filtre grupos agregados com 'HAVING COUNT(*) > 2'."
    },

    // --- NÍVEL 3: SUBQUERIES, MANIPULAÇÃO E RESGATE DO SISTEMA ---
    {
        nivel: 3,
        id: 9,
        titulo: "Acima da Média",
        conceito: "Subquery (Subconsulta)",
        enunciado: "Encontre o 'nome' e o 'preco' dos produtos que custam acima da média de preço de todos os produtos da lanchonete.",
        queryEsperada: "SELECT nome, preco FROM produtos WHERE preco > (SELECT AVG(preco) FROM produtos);",
        dica: "Use uma subconsulta no WHERE: 'WHERE preco > (SELECT AVG(preco) FROM produtos)'."
    },
    {
        nivel: 3,
        id: 10,
        titulo: "Clientes Fantasmas",
        conceito: "LEFT JOIN e IS NULL",
        enunciado: "O bug criou cadastros sem consumo. Liste o 'nome' dos clientes que nunca fizeram nenhum pedido (onde o id do pedido seja nulo).",
        queryEsperada: "SELECT clientes.nome FROM clientes LEFT JOIN pedidos ON clientes.id = pedidos.cliente_id WHERE pedidos.id IS NULL;",
        dica: "Use 'LEFT JOIN pedidos ON clientes.id = pedidos.cliente_id' e filtre com 'WHERE pedidos.id IS NULL'."
    },
    {
        nivel: 3,
        id: 11,
        titulo: "Ticket VIP",
        conceito: "Múltiplas condições e JOIN",
        enunciado: "Liste o 'nome' do cliente e o 'valor_total' dos pedidos com status 'Concluído' e valor_total maior ou igual a 50, ordenados do maior valor para o menor.",
        queryEsperada: "SELECT clientes.nome, pedidos.valor_total FROM pedidos JOIN clientes ON pedidos.cliente_id = clientes.id WHERE pedidos.status = 'Concluído' AND pedidos.valor_total >= 50 ORDER BY pedidos.valor_total DESC;",
        dica: "Combine JOIN, WHERE com 'AND' para as duas condições e finalize com ORDER BY DESC."
    },
    {
        nivel: 3,
        id: 12,
        titulo: "O Código Mestre de Reinicialização",
        conceito: "Consulta Analítica Completa",
        enunciado: "Para destravar o servidor central, exiba o 'nome' do cliente e o total gasto ('total_gasto') por cada cliente que já fez pedidos, ordenado do cliente que mais gastou para o que menos gastou.",
        queryEsperada: "SELECT clientes.nome, SUM(pedidos.valor_total) AS total_gasto FROM clientes INNER JOIN pedidos ON clientes.id = pedidos.cliente_id GROUP BY clientes.id, clientes.nome ORDER BY total_gasto DESC;",
        dica: "Faça INNER JOIN entre clientes e pedidos, use SUM(pedidos.valor_total) AS total_gasto, agrupe pelo id e nome do cliente e ordene por total_gasto DESC."
    }
];

// ============================================================================
// 2. ESTADO GLOBAL DA APLICAÇÃO
// ============================================================================
let db = null;
let sqlScriptInicial = "";
let indiceDesafioAtual = 0;
let tentativasRestantes = 3;
let desafioConcluido = false;

// ============================================================================
// 3. REFERÊNCIAS DO DOM
// ============================================================================
const elNivelAtual = document.getElementById("nivel-atual");
const elDesafioTitulo = document.getElementById("desafio-titulo");
const elDesafioConceito = document.getElementById("desafio-conceito");
const elDesafioEnunciado = document.getElementById("desafio-enunciado");
const elProgressoTexto = document.getElementById("progresso-texto");

const elSqlInput = document.getElementById("sql-input");
const elBtnExecutar = document.getElementById("btn-executar");
const elBtnProximo = document.getElementById("btn-proximo");

const elResultadoTabela = document.getElementById("resultado-tabela");
const elTentativasRestantes = document.getElementById("tentativas-restantes");
const elMensagemFeedback = document.getElementById("mensagem-feedback");
const elAreaDica = document.getElementById("area-dica");
const elTextoDica = document.getElementById("texto-dica");

const elModalRegras = document.getElementById("modal-regras");
const elBtnAbrirRegras = document.getElementById("btn-abrir-regras");
const elBtnFecharRegras = document.getElementById("btn-fechar-regras");

// ============================================================================
// 4. INICIALIZAÇÃO DO SQL.JS E BANCO DE DADOS
// ============================================================================
async function inicializarBancoDeDados() {
    try {
        exibirFeedback("Carregando sistema SQLite e restaurando backup do restaurante...", "info");

        // Inicializa o motor WebAssembly do SQL.js (ajuste o locateFile conforme seu CDN/pasta)
        const SQL = await initSqlJs({
            locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
        });

        // Busca o arquivo database.sql via fetch
        const response = await fetch("database.sql");
        if (!response.ok) {
            throw new Error(`Erro HTTP ao carregar database.sql: ${response.status}`);
        }
        sqlScriptInicial = await response.text();

        // Cria a instância do banco e popula com o script
        db = new SQL.Database();
        db.run(sqlScriptInicial);

        // Carrega o primeiro desafio
        carregarDesafio(0);
        limparFeedback();
    } catch (erro) {
        console.error("Falha na inicialização:", erro);
        exibirFeedback(`Erro crítico ao iniciar o banco de dados: ${erro.message}`, "erro");
    }
}

/**
 * Restaura o banco para o estado limpo original (útil caso o jogador execute
 * algum comando destrutivo ou ao reiniciar um desafio).
 */
function resetarEstadoBanco() {
    if (!db || !sqlScriptInicial) return;
    try {
        // Obtém todas as tabelas existentes e remove para recriar limpo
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
function carregarDesafio(indice) {
    indiceDesafioAtual = indice;
    const desafio = desafios[indiceDesafioAtual];
    tentativasRestantes = 3;
    desafioConcluido = false;

    // Atualiza UI do desafio (usa fallback seguro caso algum elemento opcional não exista no HTML)
    if (elNivelAtual) elNivelAtual.textContent = `Nível ${desafio.nivel}`;
    if (elDesafioTitulo) elDesafioTitulo.textContent = `#${desafio.id} - ${desafio.titulo}`;
    if (elDesafioConceito) elDesafioConceito.textContent = desafio.conceito;
    if (elDesafioEnunciado) elDesafioEnunciado.textContent = desafio.enunciado;
    if (elProgressoTexto) elProgressoTexto.textContent = `Desafio ${indice + 1} de ${desafios.length}`;

    // Reseta controles
    atualizarContadorTentativas();
    if (elSqlInput) {
        elSqlInput.value = "";
        elSqlInput.disabled = false;
        elSqlInput.focus();
    }
    if (elBtnExecutar) elBtnExecutar.disabled = false;
    if (elBtnProximo) elBtnProximo.style.display = "none";
    if (elResultadoTabela) elResultadoTabela.innerHTML = "<p class='placeholder'>Execute uma query para visualizar os resultados.</p>";

    // Esconde dica e limpa feedback
    ocultarDica();
    limparFeedback();
}

function reiniciarDesafioAtual() {
    exibirFeedback("⚠️ Suas 3 tentativas acabaram! O desafio foi reiniciado.", "erro");
    resetarEstadoBanco();

    setTimeout(() => {
        carregarDesafio(indiceDesafioAtual);
        exibirFeedback("🔄 Desafio reiniciado. Tente novamente com atenção à dica!", "info");
        liberarDica(); // Mantém a dica acessível após reiniciar por falhas
    }, 1500);
}

function avancarDesafio() {
    const nivelAnterior = desafios[indiceDesafioAtual].nivel;

    if (indiceDesafioAtual + 1 < desafios.length) {
        const proximoIndice = indiceDesafioAtual + 1;
        const proximoNivel = desafios[proximoIndice].nivel;

        carregarDesafio(proximoIndice);

        if (proximoNivel > nivelAnterior) {
            exibirFeedback(`🎉 Parabéns! Você desbloqueou o Nível ${proximoNivel}!`, "sucesso");
        }
    } else {
        // Fim de todos os 12 desafios
        finalizarJogo();
    }
}

function finalizarJogo() {
    desafioConcluido = true;
    if (elBtnExecutar) elBtnExecutar.disabled = true;
    if (elBtnProximo) elBtnProximo.style.display = "none";
    if (elSqlInput) elSqlInput.disabled = true;

    exibirFeedback(
        "🏆 VITÓRIA! Você corrigiu todos os bugs do SQL Burger e dominou os 3 níveis de SQL!",
        "sucesso"
    );
}

// ============================================================================
// 6. EXECUÇÃO E VALIDAÇÃO DE QUERIES SQL
// ============================================================================
function executarQueryJogador() {
    if (!db || desafioConcluido) return;

    const queryUsuario = elSqlInput.value.trim();

    if (!queryUsuario) {
        exibirFeedback("Digite um comando SQL antes de executar.", "aviso");
        return;
    }

    const desafioAtual = desafios[indiceDesafioAtual];
    let resultadoUsuario = [];
    let resultadoEsperado = [];

    try {
        // Executa a query do jogador
        resultadoUsuario = db.exec(queryUsuario);

        // Renderiza o resultado retornado pelo jogador na tela
        renderizarTabela(resultadoUsuario);

        // Executa a query esperada para obter o gabarito real dos dados
        resultadoEsperado = db.exec(desafioAtual.queryEsperada);

        // Compara os dados retornados (independente da capitalização do comando SQL digitado)
        const acertou = compararResultadosSQL(resultadoUsuario, resultadoEsperado);

        if (acertou) {
            tratarAcerto(desafioAtual);
        } else {
            tratarErro("A query foi executada, mas os dados retornados não correspondem ao esperado pelo desafio.");
        }
    } catch (erroSQL) {
        // Erro de sintaxe ou tabela/coluna inexistente no SQLite
        elResultadoTabela.innerHTML = `<div class="erro-sql">Erro de Sintaxe SQL: ${escaparHTML(erroSQL.message)}</div>`;
        tratarErro(`Erro SQL: ${erroSQL.message}`);
    }
}

/**
 * Compara dois conjuntos de resultados retornados por `db.exec()`.
 * Valida quantidade de result sets, nomes/quantidade de colunas (case-insensitive)
 * e todos os valores das linhas retornadas.
 */
function compararResultadosSQL(resUsuario, resEsperado) {
    // Ambos vazios (ex: query que não retorna linhas, se ambos baterem)
    if (resUsuario.length === 0 && resEsperado.length === 0) return true;
    if (resUsuario.length !== resEsperado.length) return false;

    for (let i = 0; i < resEsperado.length; i++) {
        const tabelaUser = resUsuario[i];
        const tabelaEsp = resEsperado[i];

        // Verifica quantidade de colunas
        if (tabelaUser.columns.length !== tabelaEsp.columns.length) {
            return false;
        }

        // Verifica nomes das colunas (normalizados em minúsculo para evitar conflitos de case)
        for (let c = 0; c < tabelaEsp.columns.length; c++) {
            const colUser = String(tabelaUser.columns[c]).trim().toLowerCase();
            const colEsp = String(tabelaEsp.columns[c]).trim().toLowerCase();
            if (colUser !== colEsp) {
                return false;
            }
        }

        // Verifica quantidade de linhas
        if (tabelaUser.values.length !== tabelaEsp.values.length) {
            return false;
        }

        // Verifica cada célula linha a linha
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

/**
 * Compara valores individuais lidando com números decimais (ponto flutuante),
 * nulos e strings.
 */
function valoresIguais(valA, valB) {
    if (valA === null && valB === null) return true;
    if (valA === null || valB === null) return false;

    // Comparação numérica com tolerância para floats (ex: AVG/SUM)
    if (typeof valA === "number" && typeof valB === "number") {
        return Math.abs(valA - valB) < 0.001;
    }

    return String(valA).trim() === String(valB).trim();
}

function tratarAcerto(desafio) {
    desafioConcluido = true;
    exibirFeedback(`✅ Bug corrigido! Excelente trabalho no desafio "${desafio.titulo}".`, "sucesso");

    if (elBtnExecutar) elBtnExecutar.disabled = true;

    if (indiceDesafioAtual + 1 < desafios.length) {
        if (elBtnProximo) {
            elBtnProximo.style.display = "inline-block";
            elBtnProximo.focus();
        } else {
            // Caso não exista botão '#btn-proximo' no HTML, avança automaticamente após 2s
            setTimeout(avancarDesafio, 2000);
        }
    } else {
        finalizarJogo();
    }
}

function tratarErro(motivo) {
    tentativasRestantes--;
    atualizarContadorTentativas();
    liberarDica();

    if (tentativasRestantes > 0) {
        exibirFeedback(
            `❌ ${motivo} Você ainda tem ${tentativasRestantes} tentativa(s). Confira a dica!`,
            "erro"
        );
    } else {
        reiniciarDesafioAtual();
    }
}

// ============================================================================
// 7. RENDERIZAÇÃO DA TABELA E FEEDBACK VISUAL
// ============================================================================
function renderizarTabela(resultados) {
    if (!elResultadoTabela) return;

    if (!resultados || resultados.length === 0) {
        elResultadoTabela.innerHTML = "<p class='sem-dados'>Comando executado com sucesso. Nenhum registro retornado.</p>";
        return;
    }

    // Renderiza o primeiro result set retornado
    const { columns, values } = resultados[0];

    let html = '<table class="tabela-sql"><thead><tr>';
    columns.forEach(col => {
        html += `<th>${escaparHTML(String(col))}</th>`;
    });
    html += "</tr></thead><tbody>";

    if (values.length === 0) {
        html += `<tr><td colspan="${columns.length}" style="text-align:center;">0 linhas retornadas</td></tr>`;
    } else {
        values.forEach(linha => {
            html += "<tr>";
            linha.forEach(celula => {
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
        elTentativasRestantes.textContent = tentativasRestantes;
    }
}

function exibirFeedback(mensagem, tipo = "info") {
    if (!elMensagemFeedback) return;
    elMensagemFeedback.textContent = mensagem;
    elMensagemFeedback.className = `feedback feedback-${tipo}`;
    elMensagemFeedback.style.display = "block";
}

function limparFeedback() {
    if (!elMensagemFeedback) return;
    elMensagemFeedback.textContent = "";
    elMensagemFeedback.className = "feedback";
    elMensagemFeedback.style.display = "none";
}

function liberarDica() {
    if (!elAreaDica) return;
    const dicaAtual = desafios[indiceDesafioAtual].dica;

    if (elTextoDica) {
        elTextoDica.textContent = dicaAtual;
    } else {
        elAreaDica.textContent = `💡 Dica: ${dicaAtual}`;
    }
    elAreaDica.style.display = "block";
}

function ocultarDica() {
    if (!elAreaDica) return;
    elAreaDica.style.display = "none";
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
        elModalRegras.style.display = "flex";
    }
}

function fecharModalRegras() {
    if (elModalRegras) {
        elModalRegras.style.display = "none";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // Eventos principais do jogo
    if (elBtnExecutar) {
        elBtnExecutar.addEventListener("click", executarQueryJogador);
    }

    if (elBtnProximo) {
        elBtnProximo.addEventListener("click", avancarDesafio);
    }

    // Atalho Ctrl+Enter ou Cmd+Enter no editor SQL para executar a query
    if (elSqlInput) {
        elSqlInput.addEventListener("keydown", (evento) => {
            if ((evento.ctrlKey || evento.metaKey) && evento.key === "Enter") {
                evento.preventDefault();
                executarQueryJogador();
            }
        });
    }

    // Eventos do Modal de Regras
    if (elBtnAbrirRegras) {
        elBtnAbrirRegras.addEventListener("click", abrirModalRegras);
    }

    if (elBtnFecharRegras) {
        elBtnFecharRegras.addEventListener("click", fecharModalRegras);
    }

    // Fechar modal ao clicar fora da caixa de conteúdo
    if (elModalRegras) {
        elModalRegras.addEventListener("click", (evento) => {
            if (evento.target === elModalRegras) {
                fecharModalRegras();
            }
        });
    }

    // Inicia o SQL.js e carrega o banco
    inicializarBancoDeDados();
});