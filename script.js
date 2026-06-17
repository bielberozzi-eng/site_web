const shapes = [
    {
        nome: "Shape Maple Old School",
        preco: "R$ 199,90",
        imagem: "imagens/shape1.jpg"
    },
    {
        nome: "Shape Drop Dead Purple",
        preco: "R$ 249,90",
        imagem: "imagens/shape2.jpg"
    },
    {
        nome: "Shape Marfim Classic",
        preco: "R$ 299,90",
        imagem: "imagens/shape3.jpg"
    }
];

const lista = document.getElementById("lista-shapes");

shapes.forEach(shape => {
    lista.innerHTML += `
        <div class="shape-item">
            <img src="${shape.imagem}" class="shape-img">

            <h4>${shape.nome}</h4>

            <p>Shape de alta qualidade para skate.</p>

            <div class="preco">
                Preço: ${shape.preco}
                <button>Comprar</button>
            </div>
        </div>
    `;
});