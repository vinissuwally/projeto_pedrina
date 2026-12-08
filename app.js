const lista = [];

class Produto {
    constructor(id, nome, descricao, categoria, preco, imagem, emoji, popular) {
        this.id = id;
        this.nome = nome;
        this.descricao = descricao;
        this.categoria = categoria;
        this.preco = preco;
        this.imagem = imagem; // Nome do arquivo da foto dentro da pasta img. Deixe "" para usar o emoji.
        this.emoji = emoji;
        this.popular = popular;
    }

    comoCard() {
        const card = document.createElement("article");
        card.setAttribute("class", "product-card");
        card.innerHTML = `
            <div class="product-art">
                ${this.imagem != "" ? `<img src="img/${this.imagem}" alt="${this.nome}">` : this.emoji}
            </div>
            <div class="product-body">
                <h3>${this.nome}</h3><p>${this.descricao}</p>
                <div class="product-bottom"><span class="price">R$ ${this.preco.toFixed(2).replace(".", ",")}</span>
                <a class="small-button" href="produto-detalhes.html?id=${this.id}">Ver detalhe</a></div>
            </div>`;
        return card;
    }

    comoDetalhe() {
        return `<div class="detail-art">${this.imagem != "" ? `<img src="img/${this.imagem}" alt="${this.nome}">` : this.emoji}</div><div><small>${this.categoria}</small><h1>${this.nome}</h1><p>${this.descricao}</p><p class="price">R$ ${this.preco.toFixed(2).replace(".", ",")}</p><a class="pill" href="cards.html">Voltar ao menu</a></div>`;
    }
}

window.addEventListener("load", function() {
    // CADASTRO DOS PRODUTOS:
    // Para trocar uma foto, coloque o arquivo na pasta "img" e altere o nome abaixo.
    // Exemplo: "classic-cinnamon.jpg". Se ainda não tiver foto, use "" para mostrar o emoji.
    const p1 = new Produto(1, "Strawberry Milk", "Milk-shake cremoso de morango com calda artesanal, pedaços da fruta e chantilly.", "classicos", 14.00, "strawberrymilk.jpg", "", true);
    const p2 = new Produto(2, "Matcha Boba", "Chá verde matcha gelado e cremoso com pérolas de tapioca.", "especiais", 16.50, "matchadrink.jpg", "", true);
    const p3 = new Produto(3, "Berry Matcha Swirl", "Camadas de creme de mirtilo, leite gelado e matcha selecionado.", "especiais", 17.00, "purpledrink.jpg", "", true);
    const p4 = new Produto(4, "Matcha Cream Frappe", "Bebida gelada batida de matcha com cobertura de chantilly e calda.", "especiais", 18.00, "teamirtilo.jpg", "", false);
    const p5 = new Produto(5, "Caramel Iced Latte", "Café espresso gelado com leite cremoso e calda de caramelo.", "bebidas", 13.50, "caramellatte.jpg", "", false);
    const p6 = new Produto(6, "Iced Mocha", "Café gelado com calda intensa de chocolate meio amargo e leite.", "bebidas", 14.50, "icedmocha.jpg", "", true);
    lista.push(p1, p2, p3, p4, p5, p6);

    const populares = document.getElementById("popular-list");
    if (populares != null) {
        for (let i = 0; i < lista.length; i++) {
            if (lista[i].popular == true) populares.append(lista[i].comoCard());
        }
    }
    exibirLista();
    exibirDetalhe();
});

function exibirLista() {
    const product_list = document.getElementById("product-list");
    if (product_list != null) {
        const busca = document.getElementById("busca");
        const categoria = document.getElementById("categoria");
        let nome = busca == null ? "" : busca.value.toLowerCase().trim();
        let cat = categoria == null ? "" : categoria.value;
        product_list.innerHTML = "";
        for (let i = 0; i < lista.length; i++) {
            let item = lista[i];
            if (item.nome.toLowerCase().trim().includes(nome) && (cat == "" || item.categoria == cat)) {
                product_list.append(item.comoCard());
            }
        }
    }
}

function exibirDetalhe() {
    const detalhe = document.getElementById("produto-detalhe");
    if (detalhe != null) {
        const parametros = new URLSearchParams(window.location.search);
        const id = parametros.get("id");
        for (let i = 0; i < lista.length; i++) {
            if (lista[i].id == id) detalhe.innerHTML = lista[i].comoDetalhe();
        }
    }
}

window.addEventListener("load", function() {
    const busca = document.getElementById("busca");
    const categoria = document.getElementById("categoria");
    if (busca != null) busca.addEventListener("input", exibirLista);
    if (categoria != null) {
        categoria.addEventListener("change", exibirLista);
        const parametros = new URLSearchParams(window.location.search);
        const cat = parametros.get("categoria");
        if (cat != null) {
            categoria.value = cat;
            exibirLista();
        }
    }
});
