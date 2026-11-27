const fotos = [
    {
        titulo: "Tecnologia e Inovação",
        categoria: "Tecnologia",
        imagem: "https://picsum.photos/seed/tecnologia1/600/400"
    },
    {
        titulo: "Mundo Digital",
        categoria: "Tecnologia",
        imagem: "https://picsum.photos/seed/tecnologia2/600/400"
    },
    {
        titulo: "Computadores",
        categoria: "Tecnologia",
        imagem: "https://picsum.photos/seed/tecnologia3/600/400"
    },
    {
        titulo: "Floresta Verde",
        categoria: "Natureza",
        imagem: "https://picsum.photos/seed/natureza1/600/400"
    },
    {
        titulo: "Montanhas",
        categoria: "Natureza",
        imagem: "https://picsum.photos/seed/natureza2/600/400"
    },
    {
        titulo: "Beleza das Flores",
        categoria: "Natureza",
        imagem: "https://picsum.photos/seed/natureza3/600/400"
    },
    {
        titulo: "Gatinho",
        categoria: "Animais",
        imagem: "https://picsum.photos/seed/animais1/600/400"
    },
    {
        titulo: "Vida Selvagem",
        categoria: "Animais",
        imagem: "https://picsum.photos/seed/animais2/600/400"
    },
    {
        titulo: "Amigos da Natureza",
        categoria: "Animais",
        imagem: "https://picsum.photos/seed/animais3/600/400"
    }
];


const galeria = document.getElementById("galeria");


const modalElemento = document.getElementById("modalImagem");
const modal = new bootstrap.Modal(modalElemento);

const modalTitulo = document.getElementById("modalTitulo");
const modalFoto = document.getElementById("modalFoto");
const modalCategoria = document.getElementById("modalCategoria");


function mostrarFotos(listaFotos) {

    galeria.innerHTML = listaFotos.map(foto => {

        const indiceOriginal = fotos.indexOf(foto);

        return `
            <div class="col-12 col-md-6 col-lg-4">

                <div class="card h-100 shadow-sm">

                    <img
                        src="${foto.imagem}"
                        class="card-img-top imagem-galeria"
                        alt="${foto.titulo}"
                    >

                    <div class="card-body">

                        <h5 class="card-title">
                            ${foto.titulo}
                        </h5>

                        <span class="badge text-bg-primary">
                            ${foto.categoria}
                        </span>

                        <button
                            class="btn btn-dark w-100 mt-3"
                            data-indice="${indiceOriginal}"
                        >
                            Ver imagem
                        </button>

                    </div>

                </div>

            </div>
        `;

    }).join("");

}


function abrirModal(indice) {

    const foto = fotos[indice];

    modalTitulo.textContent = foto.titulo;
    modalFoto.src = foto.imagem;
    modalFoto.alt = foto.titulo;

    modalCategoria.textContent = "Categoria: " + foto.categoria;

    modal.show();
}


galeria.addEventListener("click", function(event) {

    const botao = event.target.closest("[data-indice]");

    if (!botao) return;

    const indice = Number(botao.dataset.indice);

    abrirModal(indice);

});


function filtrarFotos(categoria) {

    if (categoria === "Todas") {

        mostrarFotos(fotos);

    } else {

        const fotosFiltradas = fotos.filter(foto => {
            return foto.categoria === categoria;
        });

        mostrarFotos(fotosFiltradas);

    }

}


const botoesFiltro = document.querySelectorAll(".filtro-btn");


botoesFiltro.forEach(botao => {

    botao.addEventListener("click", function() {

        const categoria = botao.dataset.categoria;

        filtrarFotos(categoria);

        
        botoesFiltro.forEach(item => {

            item.classList.remove("btn-primary");
            item.classList.add("btn-outline-primary");

        });

        botao.classList.remove("btn-outline-primary");
        botao.classList.add("btn-primary");

    });

});


mostrarFotos(fotos);
