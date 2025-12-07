# Projeto Node-RED com BrazilAPI

Este projeto é uma aplicação Node-RED que utiliza a [BrazilAPI](https://brasilapi.com.br/) para fornecer dois serviços web: um catálogo de corretoras e um buscador de CEP.

## Requisitos

*   [Node.js](https://nodejs.org/) (versão 20.x ou superior recomendada)
*   [npm](https://www.npmjs.com/) (geralmente instalado com o Node.js)

## Instalação

1.  Clone ou faça o download deste repositório.
2.  Abra um terminal na pasta raiz do projeto.
3.  Instale as dependências com o seguinte comando:
    ```bash
    npm install
    ```

## Como Executar (Método Simplificado)

Na pasta raiz do projeto, simplesmente dê um duplo-clique no arquivo `start-all.bat`.

Isso abrirá automaticamente dois terminais e iniciará tanto o back-end (Node-RED) quanto o front-end (React).

*   **Front-end (Interface do Usuário)** estará disponível em [http://localhost:3000](http://localhost:3000).
*   **Back-end (API Node-RED)** estará rodando em [http://localhost:1880](http://localhost:1880).

## Como Executar (Método Manual)

Se preferir iniciar os servidores manualmente, você precisará de dois terminais.

**Terminal 1: Back-end (Node-RED)**
```bash
# Na pasta raiz do projeto
npm start
```

**Terminal 2: Front-end (React)**
```bash
# Na pasta 'frontend'
cd frontend
npm start
```

## Funcionalidades

A aplicação é composta por um back-end Node-RED que serve como API e um front-end React que fornece uma interface de usuário moderna e amigável.

### 1. Catálogo de Corretoras

*   **Descrição**: Apresenta uma lista de todas as corretoras disponíveis na BrazilAPI em uma tabela clara e organizada.
*   **Recursos**:
    *   Layout em colunas para fácil leitura (Nome, CNPJ, Cidade).
    *   Barra de pesquisa para filtrar os resultados dinamicamente por qualquer um dos campos.

### 2. Buscador de CEP

*   **Descrição**: Uma interface simples para consultar os detalhes de um CEP.
*   **Recursos**:
    *   Campo de entrada para digitar o CEP.
    *   Exibição clara dos dados do endereço correspondente (Rua, Bairro, Cidade, Estado).

## Explorando o Back-end (Node-RED)

Para os curiosos que desejam entender como a "mágica" do back-end acontece, é possível explorar o editor visual do Node-RED.

1.  Com o projeto em execução, acesse [http://localhost:1880](http://localhost:1880) no seu navegador.
2.  Você verá um "fluxo" (flow) com vários blocos conectados. Esses são os "nós" (nodes) que definem a lógica da nossa API.
3.  **Exemplo de fluxo (Catálogo de Corretoras):**

    Para ilustrar, o fluxo que busca as corretoras se parece com isto:

    ```
    [Entrada HTTP] -----> [Busca na BrazilAPI] -----> [Resposta HTTP]
    (GET /brokers)      (Pede os dados)          (Devolve para o front-end)
    ```

    *   **Nó 1 (Entrada HTTP):** Cria o endpoint `/brokers` que o nosso front-end acessa.
    *   **Nó 2 (Busca na BrazilAPI):** Ao receber uma chamada, este nó faz uma requisição GET para a API externa da BrazilAPI.
    *   **Nó 3 (Resposta HTTP):** Pega os dados obtidos pelo nó anterior e os envia de volta como resposta da requisição.

Sinta-se à vontade para clicar nos nós e ver como eles estão configurados. É uma ótima maneira de entender o poder da programação visual!

## Guia Rápido: Como Usar o Node-RED

Para quem nunca usou a ferramenta, aqui vai um guia rápido para dar os primeiros passos.

**A Interface**

A tela do editor (`http://localhost:1880`) é dividida em três partes principais:

1.  **Paleta de Nós (à esquerda):** Sua caixa de ferramentas. Contém todos os blocos (nós) que você pode arrastar para a área de trabalho.
2.  **Workspace (no centro):** Sua área de trabalho, onde você conecta os nós para criar a lógica.
3.  **Barra Lateral (à direita):** Possui duas abas essenciais:
    *   **Info:** Mostra detalhes sobre o nó selecionado.
    *   **Debug (Depuração):** A mais importante! Mostra as mensagens e erros do seu fluxo.

**Como Interagir e Testar**

1.  **Ver a Configuração de um Nó:** Dê um **duplo-clique** em qualquer nó para ver e editar suas propriedades.
2.  **O Botão "Deploy":** Fica no canto superior direito e fica vermelho quando há alterações pendentes. **Nenhuma mudança terá efeito até que você clique em "Deploy"**.
3.  **Como Depurar (Ver o que está acontecendo):**
    *   Na paleta à esquerda, encontre o nó verde chamado `debug`.
    *   Arraste-o para o seu workspace.
    *   Conecte a saída de um nó que você quer inspecionar na entrada do nó `debug` (por exemplo, conecte a saída do nó `Get Brokers from BrazilAPI` nele).
    *   Clique em **Deploy**.
    *   Abra a aba **Debug** na barra lateral e acesse a funcionalidade no seu site. Os dados que passam por aquele fio aparecerão ali.
