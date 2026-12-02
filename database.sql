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
        titulo: "Organização das Unidades",
        conceito: "GROUP BY",
        enunciado: "O sistema precisa organizar os restaurantes de acordo com suas categorias. Faça uma consulta que mostre todas as categorias existentes, sem repeti-las.",
        queryEsperada: `SELECT categoria
FROM restaurantes
GROUP BY categoria
ORDER BY categoria;`,
        dica: "Utilize GROUP BY para agrupar os registros que possuem a mesma categoria."
    },
    {
        nivel: 2,
        id: 6,
        titulo: "Auditoria dos Pedidos",
        conceito: "COUNT",
        enunciado: "O sistema perdeu a informação sobre a quantidade total de pedidos realizados. Faça uma consulta que conte quantos pedidos estão registrados no banco de dados.",
        queryEsperada: `SELECT COUNT(*) AS total_pedidos
FROM pedidos_novo;`,
        dica: "Utilize COUNT(*) para contar todos os registros de uma tabela."
    },
    {
        nivel: 2,
        id: 7,
        titulo: "Recuperação do Faturamento",
        conceito: "SUM",
        enunciado: "O sistema precisa recuperar o faturamento total dos pedidos registrados. Faça uma consulta que some todos os valores dos pedidos.",
        queryEsperada: `SELECT SUM(valor) AS faturamento_total
FROM pedidos_novo;`,
        dica: "Utilize SUM() para somar os valores de uma coluna."
    },
    {
        nivel: 2,
        id: 8,
        titulo: "Cálculo do Ticket Médio",
        conceito: "AVG",
        enunciado: "O sistema precisa descobrir qual foi o valor médio dos pedidos realizados. Faça uma consulta que calcule a média dos valores registrados.",
        queryEsperada: `SELECT ROUND(AVG(valor), 2) AS ticket_medio
FROM pedidos_novo;`,
        dica: "Utilize AVG() para calcular a média dos valores. ROUND() pode ser usado para limitar as casas decimais."
    }
];


const desafiosNivel3 = [
    {
        nivel: 3,
        id: 9,
        titulo: "Identificação dos Restaurantes",
        conceito: "JOIN",
        enunciado: "O sistema perdeu a associação entre os pedidos e os nomes dos restaurantes. Faça uma consulta que mostre o número do pedido, o nome do cliente e o nome do restaurante responsável pelo pedido.",
        queryEsperada: `SELECT
    pedidos_novo.id_pedido,
    pedidos_novo.cliente,
    restaurantes.restaurante
FROM pedidos_novo
JOIN restaurantes
ON pedidos_novo.id_restaurante = restaurantes.id_restaurante;`,
        dica: "Utilize JOIN para relacionar as tabelas por meio da coluna id_restaurante."
    },
    {
        nivel: 3,
        id: 10,
        titulo: "Restaurantes Sem Movimento",
        conceito: "LEFT JOIN",
        enunciado: "A equipe precisa identificar quais restaurantes ainda não receberam nenhum pedido. Faça uma consulta que mostre somente os restaurantes sem pedidos registrados.",
        queryEsperada: `SELECT restaurantes.restaurante
FROM restaurantes
LEFT JOIN pedidos_novo
ON restaurantes.id_restaurante = pedidos_novo.id_restaurante
WHERE pedidos_novo.id_pedido IS NULL;`,
        dica: "Utilize LEFT JOIN para manter todos os restaurantes na consulta e IS NULL para encontrar aqueles que não possuem pedidos relacionados."
    },
    {
        nivel: 3,
        id: 11,
        titulo: "Auditoria dos Grandes Faturamentos",
        conceito: "HAVING",
        enunciado: "O sistema precisa identificar os restaurantes que possuem faturamento total igual ou superior a R$ 300. Faça uma consulta que mostre o nome do restaurante e a soma dos valores de seus pedidos, exibindo somente aqueles que atingiram esse valor.",
        queryEsperada: `SELECT
    restaurantes.restaurante,
    SUM(pedidos_novo.valor) AS faturamento_total
FROM restaurantes
JOIN pedidos_novo
ON restaurantes.id_restaurante = pedidos_novo.id_restaurante
GROUP BY restaurantes.restaurante
HAVING SUM(pedidos_novo.valor) >= 300
ORDER BY faturamento_total DESC;`,
        dica: "Utilize GROUP BY para agrupar os restaurantes e HAVING para filtrar os resultados depois da soma."
    },
    {
        nivel: 3,
        id: 12,
        titulo: "Recuperação das Categorias",
        conceito: "DISTINCT",
        enunciado: "O sistema precisa recuperar uma lista de todas as categorias de restaurantes cadastradas, sem apresentar categorias repetidas. Faça uma consulta que retorne apenas os valores únicos.",
        queryEsperada: `SELECT DISTINCT categoria
FROM restaurantes
ORDER BY categoria;`,
        dica: "Utilize DISTINCT para eliminar valores duplicados do resultado."
    }
];
