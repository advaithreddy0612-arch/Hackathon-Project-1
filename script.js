// COUNTERS

document.querySelectorAll(".counter").forEach(counter => {

    const target = +counter.dataset.target;

    let count = 0;

    const speed = target / 80 || 1;

    function updateCounter() {

        if (count < target) {

            count += speed;

            counter.innerText = Math.ceil(count);

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = target;

        }
    }

    updateCounter();
});

// FADE INS

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, { threshold: 0.15 });

document.querySelectorAll(".fade-in").forEach(item => {

    observer.observe(item);

});

// PARALLAX

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    hero.style.backgroundPositionY =
        window.scrollY * 0.4 + "px";

});

// MODAL

const modal =
    document.getElementById("leadModal");

document
    .getElementById("openForm")
    .addEventListener("click", () => {

        modal.style.display = "block";

    });

document
    .getElementById("closeModal")
    .addEventListener("click", () => {

        modal.style.display = "none";

    });

window.onclick = function (e) {

    if (e.target === modal) {

        modal.style.display = "none";

    }

};

// DARK MODE

const toggle =
    document.getElementById("themeToggle");

toggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-mode")
            ? "dark"
            : "light"
    );

});

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark-mode");

}
