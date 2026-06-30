console.log("Portfolio ALICHE KAMELIA chargé avec succès.");

// Vérification automatique des images
const images = document.querySelectorAll(".main-img, .gallery img");

images.forEach(function(image) {

    image.addEventListener("load", function() {
        console.log("Image chargée :", image.getAttribute("src"));
    });

    image.addEventListener("error", function() {
        console.error("Image introuvable :", image.getAttribute("src"));
        image.classList.add("broken-img");
    });

});

// Zoom image au clic
const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close");

images.forEach(function(image) {
    image.addEventListener("click", function() {
        modal.style.display = "block";
        modalImage.src = image.src;
    });
});

closeBtn.addEventListener("click", function() {
    modal.style.display = "none";
    modalImage.src = "";
});

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
        modalImage.src = "";
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        modal.style.display = "none";
        modalImage.src = "";
    }
});