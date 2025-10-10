// Aqui a gente está pegando do HTML algumas partes da página pra poder mexer nelas com o JavaScript

const catalogoProduto = document.querySelector('#catalogo'); // onde os produtos vão aparecer
const formProduto = document.getElementById('form-produto'); // o formulário onde a gente adiciona um novo produto
const inputTitulo = document.getElementById('input-titulo'); // o campo onde a pessoa digita o nome do produto
const inputPreco = document.getElementById('input-preco');   // o campo onde a pessoa digita o preço
const destaqueProduto = document.getElementById('destaque'); // onde vai aparecer o produto em destaque (o principal da loja)

// Cria uma lista (um array) que vai guardar todos os produtos que a gente tiver
let listaDeProdutos = [];

// -----------------------------------------------------------
// FUNÇÃO que cria o “cartão” (card) de um produto pra mostrar na tela
// -----------------------------------------------------------
function criarCardProduto(produto) {
    // Cria uma caixinha (article) pra guardar as informações do produto
    const card = document.createElement('article');
    // Adiciona algumas classes do Bootstrap pra deixar bonito
    card.className = 'card-produto col-sm-12 col-md-6 col-lg-3';
    
    // Cria a imagem do produto
    const imagem = document.createElement('img');
    // Se o produto não tiver imagem, mostra uma aleatória
    imagem.src = produto.image || 'https://picsum.photos/200/300';
    imagem.alt = produto.title; // o texto alternativo (acessibilidade)

    // Cria o título (nome) do produto
    const titulo = document.createElement('h3');
    titulo.textContent = produto.title;

    // Cria o preço do produto
    const preco = document.createElement('p');
    preco.textContent = `R$ ${Number(produto.price).toFixed(2)}`; // mostra com duas casas decimais

    // Cria um botão pra ver mais detalhes
    const botaoDetalhes = document.createElement('button');
    botaoDetalhes.classList.add('btn', 'btn-info', 'mt-4'); // deixa o botão azul e com espaçamento
    botaoDetalhes.textContent = 'Exibir detalhes';
    // Quando clicar no botão, vai chamar a função que busca os detalhes daquele produto
    botaoDetalhes.addEventListener('click', () => {
        buscarDetalhesDoProduto(produto.id);
    });

    // Junta tudo dentro do card
    card.appendChild(imagem);
    card.appendChild(titulo);
    card.appendChild(preco);
    card.appendChild(botaoDetalhes);

    // Retorna o card pronto pra ser colocado na tela
    return card;
}

// -----------------------------------------------------------
// FUNÇÃO pra mostrar todos os produtos na tela
// -----------------------------------------------------------
function renderizarProdutos() {
    catalogoProduto.innerHTML = ''; // limpa o catálogo antes de colocar os produtos novos
    listaDeProdutos.forEach(produto => {
        const card = criarCardProduto(produto); // cria um card pra cada produto da lista
        catalogoProduto.appendChild(card); // coloca o card dentro do catálogo na tela
    }) 
}

// -----------------------------------------------------------
// FUNÇÃO pra salvar a lista de produtos no navegador
// Assim, quando recarregar a página, os produtos continuam lá
// -----------------------------------------------------------
function salvarProdutosNoStorage() {
    localStorage.setItem('produtos', JSON.stringify(listaDeProdutos));
    // Transforma a lista (que é um array) em texto pra poder guardar
}

// -----------------------------------------------------------
// FUNÇÃO moderna que pega os produtos de uma API da internet
// (a FakeStoreAPI) e mostra na tela
// -----------------------------------------------------------
async function carregarProdutos() {
    try {
        // Busca os produtos da internet (API)
        const response = await fetch('https://fakestoreapi.com/products');

        // Se der erro (por exemplo, sem internet ou link quebrado), ele reclama
        if(!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        // Converte a resposta pra um formato que o JavaScript entende (JSON)
        const produtos = await response.json();

        // Guarda os produtos dentro da nossa lista
        listaDeProdutos = produtos;

        // Limpa o que estiver aparecendo na tela antes de mostrar os novos produtos
        destaqueProduto.innerHTML = '';
        catalogoProduto.innerHTML = '';

        // Se tiver pelo menos um produto...
        if(produtos.length > 0){
            // Pega o primeiro produto da lista pra ser o destaque
            const primeiroProdutoId = produtos[0].id;

            // Faz outra busca na API pra pegar mais informações só desse produto
            const responseDestaque = await fetch(`https://fakestoreapi.com/products/${primeiroProdutoId}`);

            // Se der erro de novo, avisa
            if(!response.ok){
                throw new Error(`Erro HTTP ao buscar destaque: ${responseDestaque.status}`);
            }

            // Converte o destaque pra JSON
            const produtoDestaque = await responseDestaque.json();

            // Cria o card do produto destaque e mostra na tela
            const cardDestaque = criarCardProduto(produtoDestaque);
            destaqueProduto.appendChild(cardDestaque);
        }

        // Mostra todos os produtos e salva no navegador
        renderizarProdutos();
        salvarProdutosNoStorage();
    }
    catch (erro) {
        // Se der erro em qualquer parte, mostra uma mensagem no console e na tela
        console.error("Ocorreu um erro na busca de produtos: ", erro);
        catalogoProduto.innerHTML = '<p class="error">Não foi possível carregar os produtos!</p>';
    }
}

// -----------------------------------------------------------
// Quando o usuário clicar em “Adicionar Produto”
// -----------------------------------------------------------
formProduto.addEventListener('submit', function(event){
    event.preventDefault(); // impede o site de recarregar (comportamento padrão do formulário)

    // Pega o texto digitado nos campos
    const tituloDigitado = inputTitulo.value.trim(); // remove espaços extras
    const precoDigitado = inputPreco.value;

    // Se os dois campos tiverem algo digitado
    if(tituloDigitado && precoDigitado){
        // Cria um novo produto com o que o usuário digitou
        const novoProduto = {
            id: Date.now(), // cria um ID único com base no tempo atual
            title: tituloDigitado,
            price: precoDigitado,
            image: '' // por enquanto sem imagem
        };

        // Coloca esse produto novo dentro da lista
        listaDeProdutos.push(novoProduto);

        // Atualiza a tela e salva no navegador
        renderizarProdutos();
        salvarProdutosNoStorage();

        // Limpa os campos do formulário
        inputTitulo.value = '';
        inputPreco.value = '';
    }
})

// -----------------------------------------------------------
// FUNÇÃO pra buscar detalhes de um produto específico
// (é chamada quando clica no botão “Exibir detalhes”)
// -----------------------------------------------------------
async function buscarDetalhesDoProduto(id) {
    try {
        // Busca na API as informações completas daquele produto
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok){
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const produto = await response.json();
        console.log("Detalhes do produto: ", produto);
        // Aqui poderia ser mostrado num pop-up ou numa nova seção
    }
    catch(erro) {
        console.error("Ocorreu um erro na busca dos detalhes do produto:", erro);
    }
}

// -----------------------------------------------------------
// Quando a página termina de carregar (window.onload)
// -----------------------------------------------------------
window.onload = function() {
    // Pega os produtos que estavam guardados no navegador (se existirem)
    const produtosSalvos = localStorage.getItem('produtos');

    if (produtosSalvos) {
        // Transforma o texto de volta pra lista (array)
        listaDeProdutos = JSON.parse(produtosSalvos);

        // Mostra o primeiro produto como destaque
        if(listaDeProdutos.length > 0) {
            destaqueProduto.innerHTML = '';
            const cardDestaque = criarCardProduto(listaDeProdutos[0]);
            destaqueProduto.appendChild(cardDestaque);
        }

        // Mostra todos os produtos normalmente
        renderizarProdutos();
    } else {
        // Se não tiver nada salvo, busca os produtos da internet
        carregarProdutos();
    }
}
