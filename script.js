// Aqui a gente pega (busca) os elementos do HTML pra usar no JavaScript

const catalogoProduto = document.querySelector('#catalogo');
// Pega a div onde os produtos vão aparecer (id="catalogo")

const formProduto = document.getElementById('form-produto');
// Pega o formulário onde a gente adiciona produtos

const inputTitulo = document.getElementById('input-titulo');
// Campo de texto onde digita o nome do produto

const inputPreco = document.getElementById('input-preco');
// Campo de número onde digita o preço do produto

let listaDeProdutos = [];
// Cria uma lista (um array) vazia pra guardar todos os produtos


// -------- FUNÇÃO QUE CRIA UM CARD (um bloquinho visual) PRA CADA PRODUTO --------
function criarCardProduto(produto) {
    // Cria um "article" (um bloco) pra mostrar o produto
    const card = document.createElement('article');
    card.className = 'card-produto'; // Dá uma classe pra estilizar no CSS
    
    // Cria a imagem do produto
    const imagem = document.createElement('img');
    imagem.src = produto.image || 'https://picsum.photos/200/300'; 
    // Se o produto não tiver imagem, usa uma imagem aleatória
    imagem.alt = produto.title; // Texto alternativo da imagem
    
    // Cria o título do produto
    const titulo = document.createElement('h3');
    titulo.textContent = produto.title; // Escreve o nome do produto
    
    // Cria o preço do produto
    const preco = document.createElement('p');
    preco.textContent = `R$ ${Number(produto.price).toFixed(2)}`; 
    // Mostra o preço com duas casas decimais, tipo R$ 10.00
    
    // Junta tudo dentro do card
    card.appendChild(imagem);
    card.appendChild(titulo);
    card.appendChild(preco);
    
    // Retorna o card pronto
    return card;
}


// -------- FUNÇÃO QUE MOSTRA TODOS OS PRODUTOS NA TELA --------
function renderizarProdutos() {
    catalogoProduto.innerHTML = ''; // Limpa a tela antes de mostrar de novo
    listaDeProdutos.forEach(produto => {
        // Pra cada produto da lista, cria um card
        const card = criarCardProduto(produto);
        // E coloca esse card dentro do catálogo (na tela)
        catalogoProduto.appendChild(card);
    }); 
}


// -------- FUNÇÃO QUE SALVA OS PRODUTOS NO NAVEGADOR (localStorage) --------
function salvarProdutosNoStorage() {
    // localStorage é tipo uma "caixinha" que guarda dados no navegador
    // Aqui a gente transforma a lista em texto (JSON) e salva
    localStorage.setItem('produtos', JSON.stringify(listaDeProdutos));
}


// -------- FUNÇÃO QUE PEGA PRODUTOS PRONTOS DE UMA API (site falso de exemplo) --------
function buscarProdutosDaApi() {
    fetch('https://fakestoreapi.com/products') 
    // fetch = faz uma requisição (pede os dados) pra esse link
    
    .then(response => response.json()) 
    // Quando o site responder, transforma os dados pra formato JSON (legível)
    
    .then(produtos => {
        // Aqui ele pega os produtos recebidos e guarda na lista
        listaDeProdutos = produtos;
        // Mostra os produtos na tela
        renderizarProdutos();
        // E salva no navegador
        salvarProdutosNoStorage();
    })
    .catch(erro => console.error('Erro ao buscar os produtos:', erro));
    // Se der erro, mostra no console
}


// -------- QUANDO O USUÁRIO CLICA EM "ADICIONAR PRODUTO" --------
formProduto.addEventListener('submit', function(event){
    event.preventDefault(); 
    // Isso impede que o site recarregue quando o formulário é enviado

    const tituloDigitado = inputTitulo.value.trim(); 
    // Pega o texto do campo título (e tira espaços extras)

    const precoDigitado = inputPreco.value; 
    // Pega o valor do campo preço

    // Se os dois campos estiverem preenchidos...
    if(tituloDigitado && precoDigitado){
        // Cria um novo produto com id, título e preço
        const novoProduto = {
            id: Date.now(), // Gera um número único baseado no horário atual
            title: tituloDigitado,
            price: precoDigitado,
            image: '' // Por enquanto, sem imagem
        };

        // Adiciona o novo produto na lista
        listaDeProdutos.push(novoProduto);
        // Mostra o produto novo na tela
        renderizarProdutos();
        // Salva a lista atualizada no navegador
        salvarProdutosNoStorage();
        // Limpa os campos do formulário pra ficar pronto pro próximo
        inputTitulo.value = '';
        inputPreco.value = '';
    }
});


// -------- QUANDO O SITE É ABERTO OU RECARREGADO --------
window.onload = function() {
    // Tenta pegar os produtos salvos no navegador
    const produtosSalvos = localStorage.getItem('produtos');

    if (produtosSalvos) {
        // Se tiver produtos guardados, transforma de volta em lista (JSON → objeto)
        listaDeProdutos = JSON.parse(produtosSalvos);
        // Mostra esses produtos na tela
        renderizarProdutos();
    } else {
        // Se não tiver nada salvo, busca os produtos da API
        buscarProdutosDaApi();
    }
}
