# Banco API Performance

## Introdução

Este repositório contém os testes de performance da API do Banco, desenvolvidos em **JavaScript** utilizando a ferramenta **k6**. O objetivo é avaliar o comportamento, a estabilidade e os tempos de resposta da API sob diferentes níveis de carga, identificando pontos de melhoria antes que impactem o ambiente de produção.

Os testes simulam cenários reais de uso, permitindo validar requisitos não funcionais como tempo de resposta, taxa de erros e capacidade de processamento sob carga.

## Tecnologias

- **JavaScript** – linguagem utilizada para escrita dos scripts de teste
- **k6** – ferramenta de testes de performance e carga
- **Node.js** – utilizado para suporte a scripts auxiliares e gerenciamento de dependências
- **Git** – controle de versão

## Estrutura do Repositório

```
banco-api-performance/
├── fixtures/      # Dados de massa de testes (JSON, CSV, etc.)
├── helpers/        # Funções utilitárias reutilizáveis entre os scripts
├── tests/          # Scripts de testes de performance (cenários k6)
├── utils/          # Funções de apoio (configurações, gerador de relatórios, etc.)
├── .gitignore
└── README.md
```

## Objetivo de Cada Grupo de Arquivos

### `fixtures/`
Armazena os dados utilizados como massa de teste (ex.: payloads, usuários, contas, valores de transação), garantindo que os cenários sejam consistentes e reutilizáveis entre execuções.

### `helpers/`
Contém funções auxiliares compartilhadas entre os scripts de teste, como geração de tokens, autenticação, formatação de dados e funções de apoio à execução dos cenários.

### `tests/`
Reúne os scripts principais com os cenários de testes de performance (carga, estresse, picos, etc.), responsáveis por simular as requisições à API e validar os critérios de aceitação (tempo de resposta, taxa de erro, throughput).

### `utils/`
Disponibiliza utilitários gerais do projeto, como configurações de ambiente, parâmetros de execução e geração/customização de relatórios de resultados.

## Modo de Instalação e Execução

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- [k6](https://k6.io/docs/get-started/installation/) instalado

### Instalação

```bash
git clone https://github.com/RonaldoFaustino/banco-api-performance.git
cd banco-api-performance
npm install
```

### Execução dos Testes

Para executar um teste específico:

```bash
k6 run tests/nome-do-teste.js
```

Para executar passando variáveis de ambiente (ex.: URL base da API):

```bash
k6 run -e BASE_URL=https://api.exemplo.com tests/nome-do-teste.js
```

Para gerar relatório de saída em formato JSON:

```bash
k6 run --out json=resultado.json tests/nome-do-teste.js
```

> Ajuste os comandos de acordo com os parâmetros e variáveis específicas configuradas em cada script de teste.
