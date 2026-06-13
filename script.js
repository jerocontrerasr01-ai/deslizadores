const slides = document.querySelector(".slides");

const cards = document.querySelectorAll(".card");

const dotsContainer = document.querySelector(".dots");


let position = 0;



// Crear puntos de navegación

cards.forEach((card, index) => {


    const dot = document.createElement("div");


    dot.classList.add("dot");


    if (index === 0) {

        dot.classList.add("active");

    }



    dot.onclick = () => {

        position = index;

        updateSlider();

    };



    dotsContainer.appendChild(dot);


});



const dots = document.querySelectorAll(".dot");



// Mover slider

function updateSlider() {


    slides.style.transform =
        `translateX(-${position * 100}%)`;



    dots.forEach(dot => {

        dot.classList.remove("active");

    });



    dots[position].classList.add("active");

}




// Botón siguiente

document
    .getElementById("next")
    .onclick = () => {


        position++;


        if (position >= cards.length) {

            position = 0;

        }


        updateSlider();

    };




// Botón anterior

document
    .getElementById("prev")
    .onclick = () => {


        position--;


        if (position < 0) {

            position = cards.length - 1;

        }


        updateSlider();

    };




// Cambio automático

setInterval(() => {


    position++;


    if (position >= cards.length) {

        position = 0;

    }


    updateSlider();


}, 5000);





// Control con teclado

document.addEventListener(
    "keydown",
    (event) => {


        if (event.key === "ArrowRight") {

            document.getElementById("next").click();

        }



        if (event.key === "ArrowLeft") {

            document.getElementById("prev").click();

        }


    }
);