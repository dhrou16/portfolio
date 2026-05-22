const themeButton = document.getElementById("theme-toggle");

themeButton.onclick = function(){

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        themeButton.innerText = "Dark Mode";
    }else{
        themeButton.innerText = "Light Mode";
    }

}

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.onclick = function(){
    navLinks.classList.toggle("active");
}

const cards = document.querySelectorAll(".project-card");

window.addEventListener("scroll", function(){

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){
            card.classList.add("show");
        }

    });

});

/* `window.dispatchEvent(new Event("scroll"));` is triggering a scroll event on the window object
programmatically. This can be useful in situations where you want to simulate a user scrolling
action or trigger any scroll-related event handlers that are listening for the scroll event. In this
specific code snippet, it is used to immediately trigger the scroll event listener that reveals the
project cards when the page loads, ensuring that the cards are shown without requiring the user to
manually scroll. */
window.dispatchEvent(new Event("scroll"));