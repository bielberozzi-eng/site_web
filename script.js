const products = [
    { id: "skate-montado", name: "Skate Montado Street", category: "skate-montado", categoryLabel: "Skate montado", description: "Shape street completo com trucks, rodas e rolamentos instalados.", price: 449.90, oldPrice: 549.90, image: "https://www.arbor-collective.ca/cdn/shop/files/ABR-COM-3547_ArborStreetComplete_Street8.25Logo_Green_Combined_a8587ab3-2e1f-4052-931d-d55c5bdb8f95.jpg?v=1746803365", sourceUrl: "https://www.arbor-collective.ca/products/street-series-8-0-logo-23", visual: "skate", alt: "Skate street completo Arbor com shape, trucks e rodas" },
    { id: "kit-protecao", name: "Kit de Proteção Street", category: "kit-protecao", categoryLabel: "Kit de proteção", description: "Capacete, joelheiras, cotoveleiras e munhequeiras para andar com proteção.", price: 179.90, oldPrice: 229.90, image: "https://i.ebayimg.com/images/g/LEoAAeSw9shqs-G9/s-l1600.jpg", sourceUrl: "https://www.ebay.com/itm/206576986168", visual: "protection", alt: "Kit preto de capacete e proteções para skate" },
    { id: "red-alert", name: "Alerta Vermelho", category: "shape-maple", categoryLabel: "Shape Maple", description: "Estampa vermelha sobre base escura para um visual direto e cheio de contraste.", price: 149.90, oldPrice: 179.90, image: "imagens/shape2.jpg", alt: "Shape preto com estampa vermelha de alto contraste" },
    { id: "purple-reign", name: "Purple Reign", category: "shape-maple", categoryLabel: "Shape Maple", description: "Tons de roxo e azul em uma composição clássica para quem curte shapes old school.", price: 169.90, oldPrice: 199.90, image: "imagens/shape3.jpg", alt: "Shape old school em tons de roxo e azul" },
    { id: "night-flight", name: "Night Flight", category: "old-school", categoryLabel: "Old School", description: "Shape old school com arte vintage e silhueta clássica dos anos 80.", price: 249.90, oldPrice: 299.90, image: "imagens/shape.jpg", alt: "Shape old school Drop Dead preto e madeira com arte de morcego" },
    { id: "skull-garden", name: "Skull Garden", category: "shape-nacional", categoryLabel: "Shape Nacional", description: "Shape com arte monocromática de caveiras e acabamento marcante.", price: 159.90, oldPrice: 189.90, image: "imagens/shape4.jpg", alt: "Shape preto com estampa branca de caveiras" },
    { id: "black-magic", name: "Black Magic", category: "shape-powerlyte", categoryLabel: "Shape Powerlyte", description: "Composição escura com detalhes roxos e amarelos para levar cor ao próximo rolê.", price: 189.90, oldPrice: 219.90, image: "imagens/shape5.jpg", alt: "Shape preto com ilustração em roxo e amarelo" },
    { id: "many-eyes", name: "Many Eyes", category: "shape-powerlyte", categoryLabel: "Shape Powerlyte", description: "Shape escuro com arte gráfica de alto contraste.", price: 199.90, image: "imagens/shape6.jpg", alt: "Shape preto com arte gráfica de olhos vermelhos" },
    { id: "crimson-face", name: "Crimson Face", category: "shape-nacional", categoryLabel: "Shape Nacional", description: "Shape com arte clássica e detalhes em tons escuros.", price: 179.90, image: "imagens/shape7.jpg", alt: "Shape com ilustração em tons de vermelho e preto" },
    { id: "yellow-rush", name: "Yellow Rush", category: "shape-maple", categoryLabel: "Shape Maple", description: "Shape clássico para montar um setup de street.", price: 169.90, image: "imagens/shape8.jpg", alt: "Shape amarelo com logotipo preto" },
    { id: "white-bones", name: "White Bones", category: "old-school", categoryLabel: "Old School", description: "Shape old school de silhueta larga, ideal para um setup clássico.", price: 199.90, image: "imagens/shape9.jpg", alt: "Shape old school branco com ilustração preta" },
    { id: "acid-city", name: "Acid City", category: "shape-nacional", categoryLabel: "Shape Nacional", description: "Shape street com visual vintage para sua próxima sessão.", price: 189.90, image: "imagens/shape10.jpg", alt: "Shape laranja Drop Dead com arte verde" },
    { id: "concrete-pattern", name: "Concrete Pattern", category: "shape-maple", categoryLabel: "Shape Maple", description: "Shape de madeira com shape clássico para montar seu skate.", price: 189.90, image: "imagens/shape11.jpg", alt: "Shape preto e branco com ilustração gráfica" },
    { id: "dark-ritual", name: "Dark Ritual", category: "old-school", categoryLabel: "Old School", description: "Shape old school com construção clássica para sessões de bowl e transição.", price: 219.90, image: "imagens/shape12.jpg", alt: "Shape preto old school com arte azul e vermelha" },
    { id: "truck-nacional", name: "Truck Stick 139 mm", category: "truck-nacional", categoryLabel: "Truck Nacional", description: "Par de trucks Stick com hanger preto, base prata e eixo de 139 mm.", price: 169.90, oldPrice: 199.90, image: "https://cdn.awsli.com.br/2500x2500/2599/2599701/produto/227285913b9d6cb9cfa.jpg", sourceUrl: "https://www.ollieskateshop.com.br/produto/truck-stick-139mm-preto-base-prata-par", visual: "truck", alt: "Par de trucks Stick pretos e prateados, 139 mm" },
    { id: "truck-importado", name: "Truck Independent Stage 11 149 mm", category: "truck-importado", categoryLabel: "Truck Importado", description: "Truck Independent Stage 11 polido, tamanho 149, para shapes mais largos.", price: 229.90, image: "https://princeofstreets.fbitsstatic.net/img/p/truck-independent-139-stage-11-polished-standard-152225/344026.jpg?h=450&qs=ignore&v=no-change&w=450", sourceUrl: "https://www.princeofstreets.com.br/produto/truck-independent-139-stage-11-polished-standard-152225", visual: "truck", alt: "Truck Independent Stage 11 de alumínio polido" },
    { id: "truck-independent", name: "Truck Independent Stage 11 139 mm", category: "truck-importado", categoryLabel: "Truck Independent", description: "Par de trucks Stage 11 polidos, tamanho 139, para completar um setup street.", price: 399.90, oldPrice: 449.90, image: "https://princeofstreets.fbitsstatic.net/img/p/truck-independent-139-stage-11-polished-standard-152225/344026.jpg?h=450&qs=ignore&v=no-change&w=450", sourceUrl: "https://www.princeofstreets.com.br/produto/truck-independent-139-stage-11-polished-standard-152225", visual: "truck", alt: "Par de trucks Independent Stage 11 polidos, tamanho 139" },
    { id: "truck-ace", name: "Truck Ace AF1 Polished 44", category: "truck-importado", categoryLabel: "Truck Ace", description: "Par de trucks Ace AF1 com acabamento polido e visual clássico da marca.", price: 429.90, image: "https://www.skaterhq.com.au/cdn/shop/files/ace.af1.raw_d_2048x.jpg?v=1697776797", sourceUrl: "https://www.skaterhq.com.au/products/ace-af1-trucks-polished", visual: "truck", alt: "Truck Ace AF1 polido com porca vermelha" },
    { id: "truck-stronger", name: "Truck Stronger Polido 129 mm", category: "truck-nacional", categoryLabel: "Truck Stronger", description: "Truck Stronger nacional com acabamento polido, modelo de 129 mm.", price: 189.90, oldPrice: 219.90, image: "https://www.strongertrucks.com.br/cdn/shop/files/IMG_2390.jpg?v=1761231593", sourceUrl: "https://www.strongertrucks.com.br/products/truck-stronger-skate-polido-129mm", visual: "truck", alt: "Truck Stronger polido de 129 mm" },
    { id: "parafusos", name: "Parafusos Independent Allen 1 pol.", category: "parafusos", categoryLabel: "Parafusos Independent", description: "Kit Independent com oito parafusos Allen de 1 polegada e porcas para prender os trucks ao shape.", price: 49.90, image: "https://nhsskatedirect.com/cdn/shop/products/62280_1000x.jpg?v=1745444066", sourceUrl: "https://nhsskatedirect.com/products/genuine-parts-1-in-allen-hardware-black-pk-8-independent", visual: "hardware", alt: "Kit Independent Genuine Parts com parafusos Allen pretos" },
    { id: "parafusos-phillips", name: "Parafusos Independent Allen 7/8 pol.", category: "parafusos", categoryLabel: "Parafusos Independent", description: "Jogo Independent Allen de 7/8 de polegada para fixar os trucks diretamente ao shape.", price: 39.90, image: "https://static.rockcity.com.br/public/rockcity/imagens/produtos/parafuso-independent-allen-7-8-preto-64c951ef3709b.jpg", sourceUrl: "https://www.rockcity.com.br/parafuso-independent-allen-7-8-preto/p/1167907", visual: "hardware", alt: "Conjunto de parafusos Allen pretos Independent para skate" },
    { id: "rodas", name: "Rodas Milk Skateboards 53 mm / 101A", category: "rodas", categoryLabel: "Rodas Milk", description: "Jogo de quatro rodas Milk Skateboards de 53 mm e dureza 101A para street e skatepark.", price: 169.90, oldPrice: 199.90, image: "https://images.tcdn.com.br/img/img_prod/1013584/roda_de_skate_milk_skateboards_53mm_101a_1_20250918104608_3c03d3fe43e3.jpg", sourceUrl: "https://www.skateland.com.br/skate/roda-de-skate-milk-skateboards-53mm-101a-8048", visual: "wheels", alt: "Jogo de quatro rodas Milk Skateboards 53 mm 101A" },
    { id: "rolamento", name: "Rolamentos Bones REDS 8 peças", category: "rolamento", categoryLabel: "Rolamentos Bones", description: "Conjunto Bones REDS com oito rolamentos para montar as quatro rodas do skate.", price: 149.90, oldPrice: 179.90, image: "https://www.milk-store.com/cdn/shop/products/bones-bearings-redz-precision-skate-nantes.jpg?v=1621365015&width=1946", sourceUrl: "https://bonesbearings.com/bonesr-redsr-skateboard-bearings-8-pack", visual: "bearing", alt: "Caixa Bones REDS e rolamentos com vedação vermelha" },
    { id: "rolamento-independent", name: "Rolamentos Independent GP-S 8 peças", category: "rolamento", categoryLabel: "Rolamentos Independent", description: "Kit Independent Genuine Parts GP-S com oito rolamentos para skate.", price: 139.90, image: "https://nhsskatedirect.com/cdn/shop/files/62106_1000x.jpg?v=1744060924", sourceUrl: "https://nhsskatedirect.com/products/genuine-parts-gp-s-box-8-1-set-independent-skateboard-bearings", visual: "bearing", alt: "Caixa de rolamentos Independent Genuine Parts GP-S" },
    { id: "lixa", name: "Lixa CCS Classic", category: "lixa", categoryLabel: "Lixa", description: "Folha de lixa preta para cortar no formato do shape.", price: 39.90, oldPrice: 49.90, image: "https://cdn.shopify.com/s/files/1/0519/1388/3831/files/ccs-perf-grip-black_600x600.jpg?v=1741372567", sourceUrl: "https://shop.ccs.com/products/black-street-grip-tape-sheet-9-x-33", visual: "grip", alt: "Folha preta de lixa CCS para skate" },
    { id: "amortecedores", name: "Amortecedores Independent 1/8 pol.", category: "amortecedores", categoryLabel: "Amortecedores", description: "Par de pads Independent com quatro furos para instalar entre truck e shape.", price: 29.90, image: "https://thevinessupply.co/cdn/shop/files/independent-riser-pads-1-8-independent-black-skateboard-riser-pads-shock-pads-1-8-1195858227.jpg?v=1759427400&width=800", sourceUrl: "https://thevinessupply.co/products/independent-black-skateboard-riser-pads-shock-pads-1-8", visual: "shock", alt: "Par de amortecedores Independent pretos de 1/8 de polegada" },
    { id: "chave-skate", name: "Chave T CCS Skate Tool", category: "chaves-skate", categoryLabel: "Chaves para skate", description: "Ferramenta CCS em formato T com encaixes para ajustar trucks, rodas e parafusos.", price: 39.90, oldPrice: 49.90, image: "https://cdn.shopify.com/s/files/1/0519/1388/3831/files/BQ9171A-1.jpg?v=1759384441", sourceUrl: "https://shop.ccs.com/products/ccs-skate-tool-neon-green-white?variant=45292191940791", visual: "ttool", alt: "Chave T CCS verde para manutenção de skate" },
    { id: "surfskate", name: "Carver Omni 32 Surfskate", category: "surfskate", categoryLabel: "Skate simulador de surf", description: "Surfskate Carver com trucks C5 e shape de 32 polegadas.", price: 599.90, image: "imagens/surfskate-carver.jpg", sourceUrl: "https://www.carverskateboards.co.uk/products/32-omni-c5-complete", visual: "surfskate", alt: "Surfskate Carver Omni C5 completo" },
    { id: "longboard", name: "Longboard Globe Neolas", category: "longboard", categoryLabel: "Longboard", description: "Longboard Globe com shape alongado, trucks e rodas para passeio e carving.", price: 699.90, oldPrice: 799.90, image: "https://www.boardmania.cz/imgs/products/Globe/1193596-1_Longboard_Globe_Neolas_35_75__more_main.jpg", sourceUrl: "https://www.boardmania.cz/prodej/Longboard-Globe-Neolas-35-75-", visual: "longboard", alt: "Longboard Globe Neolas completo com rodas laranja" },
    { id: "cruiser", name: "Mini Cruiser Penny White 22 pol.", category: "cruiser", categoryLabel: "Skate Cruiser", description: "Mini cruiser Penny de 22 polegadas, leve e compacto para passeios.", price: 479.90, image: "imagens/cruiser-penny.jpg", sourceUrl: "https://www.pennyskateboards.com/products/white-22", visual: "cruiser", alt: "Mini cruiser Penny branco de 22 polegadas" },
    { id: "fingerboard", name: "Fingerboard SKT", category: "fingerboard", categoryLabel: "Fingerboard", description: "Mini skate para treinar manobras com os dedos e levar para qualquer lugar.", price: 49.90, oldPrice: 69.90, image: "imagens/fingerboard.jpg", alt: "Fingerboard de madeira e componentes em miniatura" },
    { id: "camiseta", name: "Camiseta Independent Truck Co.", category: "roupas", categoryLabel: "Roupas Independent", description: "Camiseta de algodão com logo Independent Truck Company.", price: 99.90, oldPrice: 129.90, image: "https://s.dropdead.com.br/product/2024/07/60200500-truck-co.1-color.laran.jpg", sourceUrl: "https://dropdead.com.br/camiseta-manga-curta-truck-co-1-color-independent-1113199831/p", visual: "tshirt", alt: "Camiseta laranja Independent Truck Company" },
    { id: "moletom", name: "Moletom Etnies Skate", category: "roupas", categoryLabel: "Roupas Etnies", description: "Moletom preto com capuz, bolso frontal e logo Etnies no peito.", price: 199.90, image: "https://eu.etnies.com/cdn/shop/files/4130004185-976-F-001.webp?v=1762263429&width=533", sourceUrl: "https://eu.etnies.com/collections/sweatshirts", visual: "hoodie", alt: "Moletom preto Etnies com logo branco" },
    { id: "calca-cargo", name: "Calça Cargo Nike SB", category: "roupas", categoryLabel: "Roupas Nike SB", description: "Calça cargo Nike SB de corte amplo com bolsos laterais.", price: 179.90, oldPrice: 229.90, image: "https://cdn.shoppub.io/cdn-cgi/image/w%3D1000%2Ch%3D1000%2Cq%3D80%2Cf%3Dauto/mkd/media/uploads/produtos/foto/keehhzly/calca-nike-sb-cargo-kearny-black.jpg", sourceUrl: "https://www.mkdskateshop.com.br/produto/calca-nike-sb-cargo-kearny-black/", visual: "pants", alt: "Calça cargo preta Nike SB" }
];

const categoryGroups = [
    { title: "SKATE E SHAPES", items: [
        ["Skate montado", "skate-montado"], ["Kit de proteção", "kit-protecao"],
        ["Shape Maple", "shape-maple"], ["Shape Nacional", "shape-nacional"],
        ["Shape Powerlyte", "shape-powerlyte"], ["Old School", "old-school"]
    ]},
    { title: "PEÇAS", items: [
        ["Truck Nacional", "truck-nacional"], ["Truck Importado", "truck-importado"],
        ["Parafusos", "parafusos"], ["Rodas", "rodas"], ["Rolamento", "rolamento"],
        ["Lixa", "lixa"], ["Amortecedores", "amortecedores"], ["Chaves para skate", "chaves-skate"]
    ]},
    { title: "MODALIDADES E ROUPAS", items: [
        ["Skate simulador de surf", "surfskate"], ["Longboard", "longboard"],
        ["Skate Cruiser", "cruiser"], ["Fingerboard", "fingerboard"], ["Roupas", "roupas"]
    ]}
];

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const accountStorageKey = "skaterror-conta";
const guestCartKey = "skaterror-sacola-visitante";
const legacyCartKey = "skaterror-sacola";
let memoryUser = null;
const memoryCarts = {};

function readUser() {
    try {
        const savedUser = JSON.parse(localStorage.getItem(accountStorageKey) || "null");
        return savedUser && savedUser.email ? savedUser : memoryUser;
    } catch (error) {
        return memoryUser;
    }
}

function saveUser(user) {
    memoryUser = user;
    try {
        if (user) localStorage.setItem(accountStorageKey, JSON.stringify(user));
        else localStorage.removeItem(accountStorageKey);
    } catch (error) {
        // O perfil continua disponível durante esta visita.
    }
}

function cartKey() {
    const user = readUser();
    return user ? "skaterror-sacola-" + encodeURIComponent(user.email.toLowerCase()) : guestCartKey;
}

function readCart() {
    const key = cartKey();
    try {
        const savedCart = localStorage.getItem(key);
        if (savedCart) {
            const parsedCart = JSON.parse(savedCart);
            return parsedCart && typeof parsedCart === "object" && !Array.isArray(parsedCart) ? parsedCart : {};
        }
        if (key === guestCartKey) {
            const legacyCart = localStorage.getItem(legacyCartKey);
            if (legacyCart) {
                const parsedLegacyCart = JSON.parse(legacyCart);
                if (parsedLegacyCart && typeof parsedLegacyCart === "object") {
                    localStorage.setItem(guestCartKey, JSON.stringify(parsedLegacyCart));
                    return parsedLegacyCart;
                }
            }
        }
    } catch (error) {
        return memoryCarts[key] || {};
    }
    return memoryCarts[key] || {};
}

function saveCart(cart) {
    const key = cartKey();
    memoryCarts[key] = cart;
    try {
        localStorage.setItem(key, JSON.stringify(cart));
    } catch (error) {
        // O carrinho continua funcionando durante esta visita.
    }
}

function renderCategoryMenus() {
    document.querySelectorAll("[data-category-dropdown]").forEach(function (menu) {
        const columns = categoryGroups.map(function (group) {
            const links = group.items.map(function (item) {
                return '<a class="dropdown-item" href="produtos.html?categoria=' + item[1] + '">' + item[0] + '</a>';
            }).join("");
            return '<div class="col-12 col-md-4"><h2 class="mega-menu-heading">' + group.title + '</h2>' + links + '</div>';
        }).join("");
        menu.innerHTML = '<button class="nav-link dropdown-toggle" type="button" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false">Categorias</button>' +
            '<div class="dropdown-menu mega-menu"><div class="row g-3">' + columns + '</div></div>';
    });
}

function productVisual(product) {
    const localPhotos = {
        skate: "imagens/shape.jpg", protection: "imagens/fingerboard.jpg", truck: "imagens/truck.jpg",
        wheels: "imagens/wheels.jpg", bearing: "imagens/rolamentos.jpg", grip: "imagens/tape.jpg",
        hardware: "imagens/truck.jpg", shock: "imagens/truck.jpg", ttool: "imagens/truck.jpg",
        surfskate: "imagens/shape.jpg", longboard: "imagens/shape.jpg", cruiser: "imagens/shape.jpg",
        fingerboard: "imagens/fingerboard.jpg", tshirt: "imagens/shape.jpg", hoodie: "imagens/shape.jpg", pants: "imagens/shape.jpg"
    };
    const photo = product.image || localPhotos[product.visual] || "imagens/shape.jpg";
    return '<img src="' + photo + '" class="card-img-top" alt="' + product.alt + '" data-product-image="' + product.id + '" loading="lazy">';
}

function discountPercent(product) {
    if (!product.oldPrice || product.oldPrice <= product.price) return 0;
    return Math.round((1 - product.price / product.oldPrice) * 100);
}

function priceMarkup(product) {
    const discount = discountPercent(product);
    if (!discount) return '<strong class="product-price">' + currency.format(product.price) + '</strong>';
    return '<div class="price-block"><del>' + currency.format(product.oldPrice) + '</del><div class="price-current"><strong class="product-price">' +
        currency.format(product.price) + '</strong><span class="discount-label">-' + discount + '%</span></div></div>';
}

function renderProductCard(product) {
    const discount = discountPercent(product);
    const badge = discount ? '<span class="sale-badge">BLACK FRIDAY · -' + discount + '%</span>' : "";
    return '<div class="col-12 col-sm-6 col-xl-4">' +
        '<article class="card product-card h-100">' +
            '<button class="product-image-button" type="button" data-view-product="' + product.id + '" aria-label="Abrir foto e detalhes: ' + product.name + '"><span class="product-image">' + badge + productVisual(product) + '</span></button>' +
            '<div class="card-body d-flex flex-column">' +
                '<span class="product-tag">' + product.categoryLabel.toUpperCase() + '</span>' +
                '<h2 class="card-title">' + product.name + '</h2>' +
                '<p class="card-text">' + product.description + '</p>' +
                '<div class="mt-auto d-flex flex-column gap-3">' +
                    '<div>' + priceMarkup(product) + '</div>' +
                    '<div class="d-flex gap-2"><button class="btn btn-outline-dark btn-sm flex-fill" type="button" data-view-product="' + product.id + '">Ver produto</button>' +
                    '<button class="btn btn-dark btn-sm flex-fill" type="button" data-add-to-cart="' + product.id + '">Adicionar</button></div>' +
                '</div>' +
            '</div>' +
        '</article>' +
    '</div>';
}

function ensureProductDetailModal() {
    let modal = document.getElementById("productDetailModal");
    if (modal) return modal;

    const shell = document.createElement("div");
    shell.innerHTML = '<div class="modal fade product-detail-modal" id="productDetailModal" tabindex="-1" aria-labelledby="productDetailTitle" aria-hidden="true">' +
        '<div class="modal-dialog modal-dialog-centered modal-xl modal-dialog-scrollable"><div class="modal-content">' +
        '<div class="modal-header"><div><p class="eyebrow mb-1">SKATERROR / SKATE E CULTURA</p><h2 class="modal-title fs-5" id="productDetailTitle">Produto</h2></div><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar detalhes"></button></div>' +
            '<div class="modal-body"><div class="row align-items-center g-4 g-lg-5">' +
                '<div class="col-md-6"><div class="product-detail-image" id="productDetailImage"></div></div>' +
                '<div class="col-md-6"><span class="product-tag d-block" id="productDetailCategory"></span><h3 class="product-detail-heading" id="productDetailName"></h3><p class="product-detail-description" id="productDetailDescription"></p><div id="productDetailPrice" class="mb-2"></div><div class="d-flex flex-wrap align-items-center gap-3 mt-4"><button class="btn btn-danger" id="productDetailAdd" type="button">Adicionar ao carrinho</button><a class="product-source-link" id="productDetailSource" href="#" target="_blank" rel="noopener noreferrer" hidden>Ver referência da foto ↗</a></div></div>' +
            '</div></div>' +
        '</div></div></div>';
    modal = shell.firstElementChild;
    document.body.appendChild(modal);
    return modal;
}

function showProductDetail(product) {
    const modal = ensureProductDetailModal();
    const imageContainer = modal.querySelector("#productDetailImage");
    modal.querySelector("#productDetailTitle").textContent = product.name;
    modal.querySelector("#productDetailCategory").textContent = product.categoryLabel;
    modal.querySelector("#productDetailName").textContent = product.name;
    modal.querySelector("#productDetailDescription").textContent = product.description;
    modal.querySelector("#productDetailPrice").innerHTML = priceMarkup(product);
    modal.querySelector("#productDetailAdd").dataset.addToCart = product.id;
    imageContainer.innerHTML = product.image
        ? '<img class="product-detail-photo" src="' + product.image + '" alt="' + product.alt + '" data-product-image="' + product.id + '">'
        : productVisual(product);

    const sourceLink = modal.querySelector("#productDetailSource");
    sourceLink.hidden = !product.sourceUrl;
    if (product.sourceUrl) sourceLink.href = product.sourceUrl;

    if (window.bootstrap) window.bootstrap.Modal.getOrCreateInstance(modal).show();
}

function renderProducts() {
    const productList = document.getElementById("product-list");
    if (!productList) return;

    const searchInput = document.getElementById("product-search");
    const categoryFilter = document.getElementById("category-filter");
    const sortFilter = document.getElementById("sort-filter");
    const searchTerm = searchInput ? searchInput.value.trim().toLocaleLowerCase("pt-BR") : "";
    const selectedCategory = categoryFilter ? categoryFilter.value : "todos";
    const promoOnly = document.body.dataset.page === "promocoes";
    let filteredProducts = products.filter(function (product) {
        const searchableText = (product.name + " " + product.description + " " + product.categoryLabel).toLocaleLowerCase("pt-BR");
        const matchesSearch = searchableText.includes(searchTerm);
        const matchesCategory = selectedCategory === "todos" || product.category === selectedCategory;
        const matchesPromo = !promoOnly || discountPercent(product) > 0;
        return matchesSearch && matchesCategory && matchesPromo;
    });

    if (sortFilter && sortFilter.value !== "destaques") {
        filteredProducts = filteredProducts.slice().sort(function (first, second) {
            if (sortFilter.value === "menor-preco") return first.price - second.price;
            if (sortFilter.value === "maior-preco") return second.price - first.price;
            if (sortFilter.value === "maior-desconto") return discountPercent(second) - discountPercent(first);
            return 0;
        });
    }

    const count = document.getElementById("product-count");
    const emptyResults = document.getElementById("empty-results");
    if (count) count.textContent = filteredProducts.length + (filteredProducts.length === 1 ? " item encontrado" : " itens encontrados");
    if (emptyResults) emptyResults.hidden = filteredProducts.length > 0;
    productList.innerHTML = filteredProducts.map(renderProductCard).join("");
}

function renderProductCollection(selector, limit) {
    const container = document.querySelector(selector);
    if (!container) return;
    const offers = products.filter(function (product) {
        return discountPercent(product) > 0;
    }).slice(0, limit || products.length);
    container.innerHTML = offers.map(renderProductCard).join("");
}

function cartEntries() {
    const cart = readCart();
    return Object.entries(cart).map(function (entry) {
        const product = products.find(function (item) {
            return item.id === entry[0];
        });
        const quantity = Number(entry[1]);
        return product && Number.isFinite(quantity) && quantity > 0
            ? { product: product, quantity: Math.floor(quantity) }
            : null;
    }).filter(Boolean);
}

function renderCheckoutSummary(entries) {
    const summary = document.getElementById("checkout-summary");
    const totalElement = document.getElementById("payment-total");
    const emptyNotice = document.getElementById("checkout-empty");
    const submitButton = document.getElementById("simulate-payment");
    if (!summary) return;

    if (entries.length === 0) {
        summary.innerHTML = '<p class="empty-cart">Seu carrinho está vazio. Adicione produtos antes de continuar.</p>';
        if (emptyNotice) emptyNotice.hidden = false;
        if (submitButton) submitButton.disabled = true;
    } else {
        summary.innerHTML = entries.map(function (entry) {
            return '<div class="checkout-line"><span>' + entry.quantity + ' × ' + entry.product.name + '</span><strong>' +
                currency.format(entry.product.price * entry.quantity) + '</strong></div>';
        }).join("");
        if (emptyNotice) emptyNotice.hidden = true;
        if (submitButton) submitButton.disabled = false;
    }

    const total = entries.reduce(function (sum, entry) {
        return sum + entry.product.price * entry.quantity;
    }, 0);
    if (totalElement) totalElement.textContent = currency.format(total);
}

function updateCart() {
    const entries = cartEntries();
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const itemCount = entries.reduce(function (total, entry) {
        return total + entry.quantity;
    }, 0);

    document.querySelectorAll("[data-cart-count]").forEach(function (badge) {
        badge.textContent = itemCount;
    });

    document.querySelectorAll("[data-account-link]").forEach(function (link) {
        link.textContent = readUser() ? "Minha conta" : "Entrar";
    });
    const accountStatus = document.getElementById("account-status");
    if (accountStatus) {
        const user = readUser();
        accountStatus.textContent = user ? "Olá, " + user.name + " (" + user.email + "). Seu carrinho fica salvo neste navegador." : "Você está navegando como visitante. Entre para associar o carrinho a um nome e e-mail neste navegador.";
    }
    const logoutButton = document.getElementById("logout-button");
    if (logoutButton) logoutButton.hidden = !readUser();

    if (cartItems) {
        if (entries.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart mb-0">Seu carrinho está vazio. Explore as categorias para começar.</p>';
        } else {
            cartItems.innerHTML = entries.map(function (entry) {
                return '<div class="cart-line">' +
                    '<div class="cart-thumb">' + productVisual(entry.product) + '</div>' +
                    '<div><h3>' + entry.product.name + '</h3><p>' + currency.format(entry.product.price) + ' cada</p>' +
                    '<button class="btn btn-link btn-sm p-0" type="button" data-remove-from-cart="' + entry.product.id + '">Remover produto</button></div>' +
                    '<div class="cart-line-actions" aria-label="Quantidade de ' + entry.product.name + '"><button type="button" data-decrease-cart="' + entry.product.id + '" aria-label="Diminuir quantidade de ' + entry.product.name + '"' + (entry.quantity <= 1 ? ' disabled' : '') + '>-</button><span aria-live="polite">' + entry.quantity + '</span><button type="button" data-add-to-cart="' + entry.product.id + '" aria-label="Adicionar mais ' + entry.product.name + '">+</button></div>' +
                '</div>';
            }).join("");
        }
    }

    const total = entries.reduce(function (sum, entry) {
        return sum + entry.product.price * entry.quantity;
    }, 0);
    if (cartTotal) cartTotal.textContent = currency.format(total);
    renderCheckoutSummary(entries);
}

function showCartToast(productName) {
    const toastElement = document.getElementById("cartToast");
    const toastMessage = document.getElementById("cartToastMessage");
    if (!toastElement || !window.bootstrap) return;
    toastMessage.textContent = productName + " adicionado ao carrinho.";
    window.bootstrap.Toast.getOrCreateInstance(toastElement).show();
}

document.addEventListener("click", function (event) {
    const viewButton = event.target.closest("[data-view-product]");
    if (viewButton) {
        const product = products.find(function (item) {
            return item.id === viewButton.dataset.viewProduct;
        });
        if (product) showProductDetail(product);
        return;
    }

    const addButton = event.target.closest("[data-add-to-cart]");
    if (addButton) {
        const product = products.find(function (item) {
            return item.id === addButton.dataset.addToCart;
        });
        if (!product) return;
        const cart = readCart();
        cart[product.id] = (Number(cart[product.id]) || 0) + 1;
        saveCart(cart);
        updateCart();
        showCartToast(product.name);
        const detailModal = document.getElementById("productDetailModal");
        if (detailModal && window.bootstrap) {
            const modalInstance = window.bootstrap.Modal.getInstance(detailModal);
            if (modalInstance) modalInstance.hide();
        }
        return;
    }

    const decreaseButton = event.target.closest("[data-decrease-cart]");
    if (decreaseButton) {
        const cart = readCart();
        const productId = decreaseButton.dataset.decreaseCart;
        const quantity = Number(cart[productId]) || 0;
        if (quantity <= 1) return;
        cart[productId] = quantity - 1;
        saveCart(cart);
        updateCart();
        return;
    }

    const removeButton = event.target.closest("[data-remove-from-cart]");
    if (removeButton) {
        const cart = readCart();
        delete cart[removeButton.dataset.removeFromCart];
        saveCart(cart);
        updateCart();
        return;
    }

    const logoutButton = event.target.closest("[data-logout]");
    if (logoutButton) {
        saveUser(null);
        updateCart();
        const feedback = document.getElementById("login-feedback");
        if (feedback) {
            feedback.textContent = "Você saiu da sua conta. O carrinho dessa conta continua salvo neste navegador.";
            feedback.hidden = false;
        }
    }
});

document.addEventListener("error", function (event) {
    const brokenImage = event.target;
    if (!brokenImage.matches || !brokenImage.matches("img[data-product-image]")) return;
    const product = products.find(function (item) {
        return item.id === brokenImage.dataset.productImage;
    });
    if (product) brokenImage.src = ({
        skate: "imagens/shape.jpg", protection: "imagens/fingerboard.jpg", truck: "imagens/truck.jpg",
        wheels: "imagens/wheels.jpg", bearing: "imagens/rolamentos.jpg", grip: "imagens/tape.jpg",
        hardware: "imagens/truck.jpg", shock: "imagens/truck.jpg", ttool: "imagens/truck.jpg",
        surfskate: "imagens/shape.jpg", longboard: "imagens/shape.jpg", cruiser: "imagens/shape.jpg",
        fingerboard: "imagens/fingerboard.jpg", tshirt: "imagens/shape.jpg", hoodie: "imagens/shape.jpg", pants: "imagens/shape.jpg"
    })[product.visual] || "imagens/shape.jpg";
}, true);

const requestedCategory = new URLSearchParams(window.location.search).get("categoria");
const productSearch = document.getElementById("product-search");
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");
if (categoryFilter && requestedCategory && Array.from(categoryFilter.options).some(function (option) { return option.value === requestedCategory; })) {
    categoryFilter.value = requestedCategory;
}
if (productSearch) productSearch.addEventListener("input", renderProducts);
if (categoryFilter) categoryFilter.addEventListener("change", renderProducts);
if (sortFilter) sortFilter.addEventListener("change", renderProducts);

const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        loginForm.classList.add("was-validated");
        if (!loginForm.checkValidity()) return;

        const currentUser = readUser();
        const currentCart = readCart();
        const user = {
            name: document.getElementById("login-name").value.trim(),
            email: document.getElementById("login-email").value.trim().toLowerCase()
        };
        saveUser(user);
        const userCart = readCart();
        if (!currentUser) {
            Object.entries(currentCart).forEach(function (entry) {
                userCart[entry[0]] = (Number(userCart[entry[0]]) || 0) + (Number(entry[1]) || 0);
            });
            saveCart(userCart);
        }
        const feedback = document.getElementById("login-feedback");
        feedback.textContent = "Bem-vindo, " + user.name + "! Seu carrinho fica salvo neste navegador.";
        feedback.hidden = false;
        loginForm.reset();
        loginForm.classList.remove("was-validated");
        updateCart();
    });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        contactForm.classList.add("was-validated");
        if (!contactForm.checkValidity()) return;

        const name = document.getElementById("contact-name").value.trim();
        const feedback = document.getElementById("contact-feedback");
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        const endpoint = contactForm.action.replace("https://formsubmit.co/", "https://formsubmit.co/ajax/");
        submitButton.disabled = true;
        submitButton.textContent = "Enviando...";
        feedback.className = "alert alert-info mt-3 mb-0";
        feedback.textContent = "Enviando sua mensagem...";
        feedback.hidden = false;

        try {
            const response = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(Object.fromEntries(new FormData(contactForm)))
            });
            const result = await response.json();
            if (!response.ok || String(result.success) !== "true") {
                throw new Error(result.message || "O serviço de e-mail não aceitou o envio.");
            }

            feedback.className = "alert alert-success mt-3 mb-0";
            feedback.textContent = "Obrigado, " + name + "! A mensagem foi recebida pelo serviço. No primeiro envio, confirme skaterror019@gmail.com pelo e-mail de ativação para liberar os próximos.";
            contactForm.reset();
            contactForm.classList.remove("was-validated");
        } catch (error) {
            feedback.className = "alert alert-danger mt-3 mb-0";
            const message = String(error.message || "");
            if (error.name === "TypeError" || /web server|html files|referer/i.test(message)) {
                feedback.textContent = "Não foi possível acessar o serviço. Abra o site pelo Live Server ou pelo endereço publicado (não direto pelo arquivo) e confira a conexão.";
            } else if (/activation|actived/i.test(message)) {
                feedback.textContent = "O FormSubmit enviou um e-mail para skaterror019@gmail.com. Abra essa caixa e confirme a ativação do formulário; depois, tente enviar novamente.";
            } else {
                feedback.textContent = "Não foi possível enviar: " + (message || "confira a conexão e tente novamente pelo site publicado.");
            }
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });
}

const paymentForm = document.getElementById("payment-form");
if (paymentForm) {
    paymentForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const feedback = document.getElementById("payment-feedback");
        if (cartEntries().length === 0) {
            feedback.textContent = "Seu carrinho está vazio. Adicione um produto antes de continuar.";
            feedback.className = "alert alert-warning mt-3";
            feedback.hidden = false;
            return;
        }
        const selectedMethod = paymentForm.querySelector('input[name="payment-method"]:checked');
        const methodName = selectedMethod ? selectedMethod.value : "Pix";
        feedback.textContent = "Forma selecionada: " + methodName + ". Para concluir a compra, entre em contato com a SKATERROR.";
        feedback.className = "alert alert-success mt-3";
        feedback.hidden = false;
    });
}

const currentYear = document.querySelectorAll("[data-current-year]");
currentYear.forEach(function (year) {
    year.textContent = new Date().getFullYear();
});

function animateTabTitle() {
    const originalTitle = document.title;
    const messages = ["Volta pro rolê! 🛹", "Seu próximo shape está aqui", originalTitle];
    let messageIndex = 0;
    let timer = null;
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            messageIndex = 0;
            document.title = messages[messageIndex];
            timer = window.setInterval(function () {
                messageIndex = (messageIndex + 1) % messages.length;
                document.title = messages[messageIndex];
            }, 1300);
        } else {
            if (timer) window.clearInterval(timer);
            timer = null;
            document.title = originalTitle;
        }
    });
}

renderCategoryMenus();
renderProducts();
renderProductCollection("[data-promo-list]", 3);
renderProductCollection("[data-promo-page-list]");
updateCart();
animateTabTitle();
