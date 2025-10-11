// Quando o documento (página HTML) terminar de carregar completamente,
// o código dentro dessa função vai ser executado.
document.addEventListener('DOMContentLoaded', () => {
    carregarProdutos(); // chama a função que vai buscar e mostrar os produtos
});


// ====== FUNÇÃO PARA CARREGAR OS PRODUTOS DA API ======
async function carregarProdutos() {
    try {
        // Faz uma requisição (pedido) para buscar produtos de um site falso de testes
        const response = await fetch('https://fakestoreapi.com/products');

        // Se o site responder com erro (ex: 404, 500...), cai nesse if
        if(!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`); 
            // Cria um erro personalizado mostrando o código do problema
        }

        // Converte a resposta da API (que vem em texto) para JSON (objeto do JavaScript)
        const produtos = await response.json();

        // Pega o corpo da tabela no HTML (onde os produtos vão aparecer)
        const tbody = document.getElementById('products-table-body');

        tbody.innerHTML = ''; 
        // Limpa qualquer produto que já estava aparecendo antes

        // Percorre (loop) todos os produtos que vieram da API
        produtos.forEach(produto => {
            adicionarLinhaProduto(produto); 
            // Chama a função que cria uma linha pra cada produto na tabela
        });

    } catch (error) {
        // Se der qualquer erro durante o processo (ex: sem internet, API fora do ar, etc)
        console.error('Falha ao carregar produtos: ', error);
    }
}


// ====== FUNÇÃO PARA ADICIONAR UMA LINHA NA TABELA ======
function adicionarLinhaProduto(produto) {
    // Pega o corpo da tabela de produtos
    const tbody = document.getElementById('products-table-body');
    
    // Cria uma nova linha (tr) na tabela
    const tr = document.createElement('tr');

    // Adiciona dentro da linha o conteúdo HTML de cada célula (coluna)
    tr.innerHTML = `
        <td>${produto.id}</td>  <!-- ID do produto -->
        <td>${produto.title}</td> <!-- Nome/título do produto -->
        <td>R$ ${produto.price.toFixed(2)}</td> <!-- Preço formatado com 2 casas decimais -->
        <td>
          <!-- Botões de ação para editar e deletar -->
            <button class="btn btn-warning btn-sm edit-btn" data-id="${produto.id}">Editar</button>
            <button class="btn btn-danger btn-sm delete-btn" data-id="${produto.id}">Deletar</button>
        </td>
    `;
    // Adiciona essa nova linha no final da tabela
    tbody.appendChild(tr);
}


// ====== VARIÁVEIS PARA CONTROLAR A MODAL E OS ELEMENTOS ======

// Pega o botão "Adicionar novo produto"
const addProductBtn = document.getElementById('add-product-btn');

// Pega o elemento da janela modal no HTML
const productModalElement = document.getElementById('product-modal');

// Cria uma instância do Bootstrap pra controlar a janela (abrir, fechar, etc)
const productModal = new bootstrap.Modal(productModalElement);

// Pega o formulário da modal (onde preenche título e preço)
const productForm = document.getElementById('product-form');

// Pega o título da modal (aquele "Adicionar produto" que aparece em cima)
const productModalLabel = document.getElementById('product-modal-label');

// Pega o campo de texto do título
const productTitleInput = document.getElementById('product-title');

// Pega o campo do preço
const productPriceInput = document.getElementById('product-price');


// ====== QUANDO CLICA NO BOTÃO "ADICIONAR NOVO PRODUTO" ======
addProductBtn.addEventListener('click', () => {
    productModalLabel.textContent = 'Adicionar novo produto'; 
    // Muda o texto da modal (caso fosse “Editar”, volta pra “Adicionar”)
    
    productForm.reset(); 
    // Limpa os campos pra não ficar nada escrito de antes
    
    productModal.show(); 
    // Mostra a janela modal na tela
});


// ====== QUANDO O FORMULÁRIO É ENVIADO (BOTÃO SALVAR) ======
productForm.addEventListener('submit', async (event) => {
    event.preventDefault(); 
    // Impede o comportamento padrão do formulário (recarregar a página)

    // Cria um objeto com os dados do novo produto que o usuário digitou
    const produto = {
        title: productTitleInput.value, // valor do campo título
        price: parseFloat(productPriceInput.value), // valor do campo preço convertido pra número
        description: 'Descrição Demonstrativa', // texto fixo só pra exemplo
        image: 'https://i.pravatar.cc', // imagem genérica
        category: 'eletronicos' // categoria de exemplo
    }

    // Chama a função pra enviar esse produto pra API
    await adicionarProduto(produto);
});


// ====== FUNÇÃO PRA ENVIAR UM NOVO PRODUTO PRA API ======
async function adicionarProduto(produto) {
    try {
        // Faz uma requisição do tipo POST (enviar dados)
        const response = await fetch('https://fakestoreapi.com/products', {
           method: 'POST', // tipo de requisição
           headers: {
            'Content-Type': 'application/json' // informa que estamos enviando JSON
           },
           body: JSON.stringify(produto) // transforma o objeto em texto JSON pra enviar
        });

        // Se a resposta da API for ruim (erro HTTP)
        if(!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        // Converte a resposta em objeto novamente
        const produtoAdicionado = await response.json();

        // Adiciona o novo produto na tabela sem precisar recarregar a página
        adicionarLinhaProduto(produtoAdicionado);

        // Fecha a janela modal depois de salvar
        productModal.hide();

    } catch(error) {
        // Se der erro em qualquer parte, mostra no console
        console.error('Falha ao adicionar produto: ', error);
    }
}
 