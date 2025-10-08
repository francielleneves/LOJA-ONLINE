// Pega o elemento com id "catalogo" do HTML (onde os produtos serão mostrados)
const catalogoProduto = document.querySelector('#catalogo');

// Pega o formulário de adicionar produtos
const formProduto = document.getElementById('form-produto');

// Pega o campo onde o usuário digita o título do produto
const inputTitulo = document.getElementById('input-titulo');

// Pega o campo onde o usuário digita o preço do produto
const inputPreco = document.getElementById('input-preco');


// Cria uma lista vazia para guardar os produtos
let listaDeProdutos = [];


// Função que cria um “card” (caixinha visual) com as informações de um produto
function criarCardProduto(produto) {
    // Cria uma div para o card
    const card = document.createElement('div');
    card.className = 'card-produto'; // adiciona uma classe para poder estilizar no CSS

    // Cria uma imagem do produto
    const imagem = document.createElement('img');
    // Usa a imagem do produto, ou uma imagem aleatória se não tiver
    imagem.src = produto.image || 'https://picsum.photos/200/300';
    // Texto alternativo caso a imagem não carregue
    imagem.alt = produto.title;

    // Cria um título (nome do produto)
    const titulo = document.createElement('h2');
    titulo.textContent = produto.title;

    // Cria um parágrafo para o preço do produto
    const preco = document.createElement('p');
    // Mostra o preço no formato “R$ 00,00”
    preco.textContent = `R$ ${Number(produto.price).toFixed(2)}`;

    // Adiciona (coloca dentro da div) a imagem, o título e o preço
    card.appendChild(imagem);
    card.appendChild(titulo);
    card.appendChild(preco);

    // Retorna o card completo
    return card;
}


// Função que mostra os produtos na tela
function renderizarProdutos() {
    catalogoProduto.innerHTML = ''; // limpa o conteúdo do catálogo antes de mostrar os novos

    // Para cada produto na lista, cria um card e adiciona ao catálogo
    listaDeProdutos.forEach(produto => {
        const card = criarCardProduto(produto);
        catalogoProduto.appendChild(card);
    });
}


// Função que salva os produtos no navegador (localStorage)
function salvarProdutosNoStorage() {
    // Transforma a lista em texto e salva com o nome “produtos”
    localStorage.setItem('produtos', JSON.stringify(listaDeProdutos));
}


// Função que busca produtos prontos da internet (API)
function buscarProdutosDaApi() {
    // Faz uma requisição para pegar produtos de um site externo
    fetch('https://fakestoreapi.com/products')
    .then(response => response.json()) // transforma a resposta em formato JSON (objeto)
    .then(produtos => {
        // Guarda os produtos recebidos na lista
        listaDeProdutos = produtos;

        // Mostra os produtos na tela
        renderizarProdutos();

        // E salva no localStorage
        salvarProdutosNoStorage();
    })
    .catch(erro => console.error('Erro ao buscar os produtos:', erro)); // mostra erro se falhar
}


// Quando o formulário for enviado (clicar no botão “Adicionar Produto”)
formProduto.addEventListener('submit', function(event) {
    // Impede o comportamento padrão do formulário (recarregar a página)
    event.preventDefault();

    // Pega o texto digitado e remove espaços extras
    const tituloDigitado = inputTitulo.value.trim();
    // Pega o valor digitado no campo de preço
    const precoDigitado = inputPreco.value;

    // Verifica se os dois campos estão preenchidos
    if (tituloDigitado && precoDigitado) {
        // Cria um novo objeto de produto com as informações digitadas
        const novoProduto = {
            id: Date.now(), // cria um id único com base na hora atual
            title: tituloDigitado, // nome do produto
            price: precoDigitado,  // preço
            image: ''              // sem imagem por enquanto
        };

        // Adiciona o novo produto na lista
        listaDeProdutos.push(novoProduto);

        // Atualiza o catálogo na tela
        renderizarProdutos();

        // Salva a lista atualizada no localStorage
        salvarProdutosNoStorage();

        // Limpa os campos do formulário
        inputTitulo.value = '';
        inputPreco.value = '';
    }
});


// Quando a página for carregada
window.onload = function() { 
    // Verifica se existem produtos salvos no navegador
    const produtosSalvos = localStorage.getItem('produtos');

    if (produtosSalvos) {
        // Se existirem, transforma o texto em lista novamente
        listaDeProdutos = JSON.parse(produtosSalvos);
        // E mostra esses produtos na tela
        renderizarProdutos();
    } else {
        // Se não houver nada salvo, busca os produtos da API
        buscarProdutosDaApi();
    }
}
