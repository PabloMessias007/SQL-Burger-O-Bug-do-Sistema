# 🍔 SQL Burger: O Bug do Sistema

**Jogue online:** https://pablomessias007.github.io/SQL-Burger-O-Bug-do-Sistema/

## 📖 Sobre o Jogo
O sistema de gestão da rede **SQL Burger** sofreu uma falha crítica e os relatórios operacionais e financeiros ficaram instáveis. Assumindo o papel de operador no terminal SQLite, o jogador deve escrever e executar comandos SQL reais para recuperar dados, auditar métricas e restaurar as consultas do sistema.

---

## 📜 Manual de Regras
- **Objetivo:** Concluir todos os desafios dos 3 níveis sequenciais para restaurar as consultas e finalizar a operação do sistema.
- **Número de jogadores:** 1 jogador (modo individual direto no navegador, sem necessidade de instalação).
- **Como se joga:** Em cada desafio, o jogador lê o diagnóstico e o enunciado, consulta a estrutura das tabelas na barra lateral, digita a consulta SQL no terminal e clica em **EXECUTAR QUERY** (ou pressiona `Ctrl/Cmd + Enter`). Se o resultado corresponder ao esperado, o desafio é concluído e libera o próximo.
- **Como passar de nível:** O jogo possui **3 níveis sequenciais** (Nível 1 → Nível 2 → Nível 3). Para desbloquear o próximo nível, o jogador deve concluir corretamente todos os desafios do nível atual na ordem apresentada.
- **Em caso de erro:** Consultas com erro de sintaxe ou resultado diferente do esperado descontam 1 tentativa (de um total de 3 por desafio) e exibem a mensagem de falha na saída. O jogador pode usar o botão **DICA** quando precisar de orientação. Se as 3 tentativas acabarem, o desafio atual é reiniciado.

---

## 🗺️ Níveis e Conceitos SQL
Cada nível aborda **4 conceitos** de Banco de Dados aplicadas em desafios práticos:

- **Nível 01 — Recuperação:**
  - `SELECT`: Seleção de colunas específicas das tabelas.
  - `WHERE`: Filtragem de registros por condições (ex.: categoria ou valor mínimo).
  - `ORDER BY`: Ordenação dos resultados (ex.: ordem decrescente por valor).
  - `LIMIT`: Restrição da quantidade de linhas retornadas.

- **Nível 02 — Auditoria:**
  - `GROUP BY`: Agrupamento de registros por coluna (ex.: categoria).
  - `COUNT`: Contagem de registros ou unidades.
  - `SUM`: Soma de valores numéricos (ex.: faturamento total).
  - `AVG`: Cálculo de média (ex.: ticket médio arredondado).

- **Nível 03 — Restauração:**
  - `JOIN`: Junção de registros entre `restaurantes` e `pedidos_novo`.
  - `DISTINCT`: Eliminação de valores repetidos nos resultados.
  - `HAVING`: Filtragem de grupos após agregação (ex.: faturamento total `>= 300`).
  - `ORDER BY`: Ordenação dos resultados agregados/cruzados.

---

## 🗄️ Modelo de Dados
O banco de dados em memória utiliza duas tabelas relacionadas:

1. **`restaurantes`** (Unidades cadastradas na rede)
   - `id_restaurante` (`INTEGER`, **PRIMARY KEY**): Identificador único do restaurante.
   - `restaurante` (`TEXT`): Nome da unidade.
   - `categoria` (`TEXT`): Categoria do estabelecimento (ex.: `Hamburgueria`, `Pizzaria`, `Japonesa`, `Italiana`, `Mexicana`).

2. **`pedidos_novo`** (Pedidos registrados no sistema)
   - `id_pedido` (`INTEGER`, **PRIMARY KEY**): Identificador único do pedido.
   - `id_restaurante` (`INTEGER`, **FOREIGN KEY**): Referência a `restaurantes(id_restaurante)`.
   - `cliente` (`TEXT`): Nome do cliente.
   - `valor` (`INTEGER`): Valor do pedido.

---

## 💻 Tecnologias Utilizadas
- **HTML5, CSS3 e JavaScript:** Interface, terminal interativo e controle sequencial de progressão.
- **SQL.js (SQLite via WebAssembly):** Execução de consultas SQLite diretamente no navegador.
- **GitHub Pages:** Publicação e acesso via link online.

---

## 👥 Equipe
- Augusto Rocha
- José Paulo
- Pablo Messias
- Pedro Lucas
- Victório Augusto