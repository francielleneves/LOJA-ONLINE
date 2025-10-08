// Pega o elemento HTML que tem o id "catalogo" (onde os produtos vão aparecer)
const catalogoProduto = document.querySelector('#catalogo');
// Pega o formulário que adiciona novos produtos
const formProduto = document.getElementById('form-produto');
// Pega o campo de texto onde o usuário digita o título do produto
const inputTitulo = document.getElementById('input-titulo');
// Pega o campo onde o usuário digita o preço do produto
const inputPreco = document.getElementById('input-preco');
// Cria uma lista (array) para guardar todos os produtos
let listaDeProdutos = [];
// ----------------------------------------------------------
// Função que cria o "card" (caixinha) visual de cada produto
// ----------------------------------------------------------
function criarCardProduto(produto) {
    // Cria um elemento HTML <article>, que será o card do produto
    const card = document.createElement('article');
    // Adiciona classes CSS para estilizar o card
    card.className = 'card-produto col-sm-12 col-md-6 col-lg-3';
    
    // Cria uma imagem para o produto
    const imagem = document.createElement('img');
    // Se o produto tiver imagem, usa ela; se não tiver, mostra uma imagem aleatória
    imagem.src = produto.image || 'https://picsum.photos/200/300';
    // Define o texto alternativo (aparece se a imagem não carregar)
    imagem.alt = produto.title;

    // Cria um título (<h3>) e coloca o nome do produto dentro
    const titulo = document.createElement('h3');
    titulo.textContent = produto.title;

    // Cria um parágrafo (<p>) para mostrar o preço
    const preco = document.createElement('p');
    // Mostra o preço com duas casas decimais
    preco.textContent = `R$ ${Number(produto.price).toFixed(2)}`;

    // Junta tudo dentro do card (imagem + título + preço)
    card.appendChild(imagem);
    card.appendChild(titulo);
    card.appendChild(preco);

    // Retorna o card completo para ser mostrado na tela
    return card;
}

// ----------------------------------------------------------
// Função que mostra (renderiza) todos os produtos na tela
// ----------------------------------------------------------
function renderizarProdutos() {
    catalogoProduto.innerHTML = ''; // Limpa tudo antes de mostrar os novos produtos

    // Para cada produto da lista, cria um card e adiciona no catálogo
    listaDeProdutos.forEach(produto => {
        const card = criarCardProduto(produto);
        catalogoProduto.appendChild(card);
    });
}

// ----------------------------------------------------------
// Função que salva os produtos no armazenamento do navegador
// ----------------------------------------------------------
function salvarProdutosNoStorage() {
    // Salva os produtos no localStorage (como texto JSON)
    localStorage.setItem('produtos', JSON.stringify(listaDeProdutos));
}

// ----------------------------------------------------------
// Função que busca produtos de uma API externa (Fake Store)
// ----------------------------------------------------------
function buscarProdutosDaApi() {
    // fetch = busca informações da internet
    fetch('https://fakestoreapi.com/products')
        .then(response => response.json()) // Converte a resposta em formato JSON (legível pelo JS)
        .then(produtos => {
            // Guarda os produtos recebidos na nossa lista
            listaDeProdutos = produtos;
            // Mostra os produtos na tela
            renderizarProdutos();
            // Salva no localStorage
            salvarProdutosNoStorage();
        })
        .catch(erro => console.error('Erro ao buscar os produtos:', erro));
        // Se der erro na conexão ou na API, mostra uma mensagem no console
}

// ----------------------------------------------------------
// Quando o formulário for enviado (clicar no botão "Adicionar")
// ----------------------------------------------------------
formProduto.addEventListener('submit', function(event){
    event.preventDefault(); 
    // impede o site de recarregar (comportamento padrão do form)

    // Pega o que o usuário digitou
    const tituloDigitado = inputTitulo.value.trim(); // trim() tira espaços extras
    const precoDigitado = inputPreco.value;

    // Só adiciona se o título e o preço tiverem sido preenchidos
    if (tituloDigitado && precoDigitado) {
        // Cria um novo produto com os dados digitados
        const novoProduto = {
            id: Date.now(), // Gera um ID único baseado na data atual
            title: tituloDigitado, // Nome do produto
            price: precoDigitado, // Preço do produto
            image: '' // Nenhuma imagem (pode ser adicionada depois)
        };

        // Adiciona o novo produto à lista
        listaDeProdutos.push(novoProduto);
        // Atualiza a tela com o novo produto
        renderizarProdutos();
        // Salva tudo no localStorage
        salvarProdutosNoStorage();
        // Limpa os campos do formulário
        inputTitulo.value = '';
        inputPreco.value = '';
    }
});

// ----------------------------------------------------------
// Quando a página é carregada (atualizada ou aberta)
// ----------------------------------------------------------
window.onload = function() {
    // Tenta pegar os produtos salvos no localStorage
    const produtosSalvos = localStorage.getItem('produtos');

    if (produtosSalvos) {
        // Se já tiver produtos salvos, converte o texto de volta para array
        listaDeProdutos = JSON.parse(produtosSalvos);
        // Mostra os produtos salvos na tela
        renderizarProdutos();
    } else {
        // Se não tiver nada salvo, busca os produtos da API
        buscarProdutosDaApi();
    }
}
