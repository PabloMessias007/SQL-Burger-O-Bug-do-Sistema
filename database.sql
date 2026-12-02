PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS pedidos_novo;
DROP TABLE IF EXISTS restaurantes;

CREATE TABLE restaurantes (
    id_restaurante INTEGER PRIMARY KEY,
    restaurante TEXT NOT NULL,
    categoria TEXT NOT NULL
);

CREATE TABLE pedidos_novo (
    id_pedido INTEGER PRIMARY KEY,
    id_restaurante INTEGER NOT NULL,
    cliente TEXT NOT NULL,
    valor INTEGER NOT NULL,
    FOREIGN KEY (id_restaurante) REFERENCES restaurantes(id_restaurante)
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

const desafiosNivel1 = [
  {
    nivel: 1,
    id: 1,
    titulo: "Recuperar Lista de Restaurantes",
    conceito: "SELECT",
    enunciado: "O painel de parceiros perdeu a visualização básica. Selecione apenas as colunas restaurante e categoria da tabela restaurantes.",
    queryEsperada: "SELECT restaurante, categoria FROM restaurantes;",
    dica: "Evite o asterisco (*): especifique apenas as colunas desejadas e a tabela de origem."
  },
  {
    nivel: 1,
    id: 2,
    titulo: "Pedidos de Valor Alto",
    conceito: "WHERE",
    enunciado: "A cozinha precisa conferir os pedidos maiores ou iguais a 100. Retorne todas as colunas de pedidos_novo onde valor seja maior ou igual a 100.",
    queryEsperada: "SELECT * FROM pedidos_novo WHERE valor >= 100;",
    dica: "Use uma cláusula condicional para filtrar linhas com base no campo valor."
  },
  {
    nivel: 1,
    id: 3,
    titulo: "Ranking por Valor do Pedido",
    conceito: "ORDER BY",
    enunciado: "Organize a fila de auditoria mostrando cliente e valor da tabela pedidos_novo do maior valor para o menor.",
    queryEsperada: "SELECT cliente, valor FROM pedidos_novo ORDER BY valor DESC;",
    dica: "Pense em como ordenar um resultado numericamente de forma decrescente pela coluna de valor."
  },
  {
    nivel: 1,
    id: 4,
    titulo: "Top 3 Pedidos Mais Caros",
    conceito: "LIMIT",
    enunciado: "Para fechar o resumo rápido do turno, exiba apenas cliente e valor dos 3 pedidos de maior valor em pedidos_novo.",
    queryEsperada: "SELECT cliente, valor FROM pedidos_novo ORDER BY valor DESC LIMIT 3;",
    dica: "Primeiro garanta a ordem correta dos valores e depois restrinja a quantidade de linhas retornadas."
  }
];


const desafiosNivel2 = [
    {
        nivel: 2,
        id: 5,
        titulo: "Unidades por Categoria",
        conceito: "GROUP BY",
        enunciado: "A gerência precisa saber como a rede está distribuída. Exiba cada categoria de restaurante e a quantidade total de unidades cadastradas em cada uma (use o apelido total_unidades), em ordem alfabética de categoria.",
        queryEsperada: `SELECT categoria, COUNT(*) AS total_unidades
FROM restaurantes
GROUP BY categoria
ORDER BY categoria;`,
        dica: "Agrupe os registros pela coluna de categoria antes de contar quantas linhas pertencem a cada grupo."
    },
    {
        nivel: 2,
        id: 6,
        titulo: "Auditoria dos Pedidos",
        conceito: "COUNT",
        enunciado: "O sistema perdeu a informação sobre o volume total de vendas. Faça uma consulta que conte quantos pedidos estão registrados no banco de dados (use o apelido total_pedidos).",
        queryEsperada: `SELECT COUNT(*) AS total_pedidos
FROM pedidos_novo;`,
        dica: "Existe uma função de agregação específica para retornar a contagem total de linhas de uma tabela."
    },
    {
        nivel: 2,
        id: 7,
        titulo: "Recuperação do Faturamento",
        conceito: "SUM",
        enunciado: "O fechamento de caixa exige o valor bruto arrecadado na noite. Some todos os valores registrados na tabela pedidos_novo (use o apelido faturamento_total).",
        queryEsperada: `SELECT SUM(valor) AS faturamento_total
FROM pedidos_novo;`,
        dica: "Aplique uma função de agregação numérica diretamente sobre a coluna que guarda o preço de cada pedido."
    },
    {
        nivel: 2,
        id: 8,
        titulo: "Cálculo do Ticket Médio",
        conceito: "AVG",
        enunciado: "Descubra qual foi o valor médio gasto por pedido na noite, arredondado para 2 casas decimais (use o apelido ticket_medio).",
        queryEsperada: `SELECT ROUND(AVG(valor), 2) AS ticket_medio
FROM pedidos_novo;`,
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
        queryEsperada: `SELECT
    pedidos_novo.id_pedido,
    pedidos_novo.cliente,
    restaurantes.restaurante
FROM pedidos_novo
JOIN restaurantes
ON pedidos_novo.id_restaurante = restaurantes.id_restaurante;`,
        dica: "Conecte as duas tabelas usando a chave que aparece em ambas."
    },
    {
        nivel: 3,
        id: 10,
        titulo: "Categorias Ativas na Noite",
        conceito: "DISTINCT",
        enunciado: "Nem toda categoria cadastrada teve movimento hoje. Liste, sem repetições e em ordem alfabética, apenas as categorias dos restaurantes que realmente receberam pedidos.",
        queryEsperada: `SELECT DISTINCT restaurantes.categoria
FROM restaurantes
JOIN pedidos_novo
ON restaurantes.id_restaurante = pedidos_novo.id_restaurante
ORDER BY restaurantes.categoria;`,
        dica: "Cruze os restaurantes com os pedidos realizados e evite que a mesma categoria apareça várias vezes no resultado."
    },
    {
        nivel: 3,
        id: 11,
        titulo: "Auditoria dos Grandes Faturamentos",
        conceito: "HAVING",
        enunciado: "Identifique os restaurantes com faturamento total igual ou superior a 300. Mostre o nome do restaurante e a soma de seus pedidos (use o apelido faturamento_total), do maior para o menor faturamento.",
        queryEsperada: `SELECT
    restaurantes.restaurante,
    SUM(pedidos_novo.valor) AS faturamento_total
FROM restaurantes
JOIN pedidos_novo
ON restaurantes.id_restaurante = pedidos_novo.id_restaurante
GROUP BY restaurantes.restaurante
HAVING SUM(pedidos_novo.valor) >= 300
ORDER BY faturamento_total DESC;`,
        dica: "Diferente do WHERE, existe uma cláusula própria para filtrar resultados depois que os valores já foram agrupados e somados."
    },
    {
        nivel: 3,
        id: 12,
        titulo: "Ranking de Volume por Unidade",
        conceito: "ORDER BY",
        enunciado: "Para fechar a auditoria administrativa, liste o nome de cada restaurante que teve vendas e o seu total de pedidos (use o apelido total_pedidos), ordenando do restaurante com mais pedidos para o com menos pedidos.",
        queryEsperada: `SELECT
    restaurantes.restaurante,
    COUNT(pedidos_novo.id_pedido) AS total_pedidos
FROM restaurantes
JOIN pedidos_novo
ON restaurantes.id_restaurante = pedidos_novo.id_restaurante
GROUP BY restaurantes.restaurante
ORDER BY total_pedidos DESC;`,
        dica: "Cruze as tabelas, agrupe por unidade para contar os pedidos e defina a ordenação decrescente no final."
    }
];