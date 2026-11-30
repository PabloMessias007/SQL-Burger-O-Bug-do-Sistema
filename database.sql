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
