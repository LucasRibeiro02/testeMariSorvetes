document.addEventListener("DOMContentLoaded", () => {

    const itensGaleria = document.querySelectorAll(".item-galeria");
    const modal = document.querySelector(".modal");
    const modalImg = modal.querySelector("img");
    const closeBtn = document.querySelector(".modal-close");

    itensGaleria.forEach(item => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img"); // primeira imagem (sorvete)
            modal.classList.add("active");
            modalImg.src = img.src;
            modalImg.alt = img.alt;
        });
    });

    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });

});



closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

document.addEventListener("DOMContentLoaded", () => {

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 50);
    });

});


