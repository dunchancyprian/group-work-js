// =========================
// SKILLS TOGGLE
// =========================
document.querySelectorAll(".skill-item").forEach(function(item) {
    item.addEventListener("click", function () {
        this.classList.toggle("active");
    });
});

// =========================
// TABLE SORT BY YEAR
// =========================
let asc = true;

function sortTable() {
    const table = document.querySelector("table");
    let rows = Array.from(table.rows).slice(1);

    rows.sort(function (a, b) {
        return asc
            ? a.cells[2].innerText - b.cells[2].innerText
            : b.cells[2].innerText - a.cells[2].innerText;
    });

    asc = !asc;

    rows.forEach(row => table.appendChild(row));
}

// =========================
// HOBBIES TOGGLE
// =========================
function toggleHobbies() {
    const text = document.getElementById("hobbyText");

    if (text.style.display === "none") {
        text.style.display = "block";
    } else {
        text.style.display = "none";
    }
}

// =========================
// DARK MODE
// =========================
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// =========================
// LIGHTBOX IMAGE
// =========================
const img = document.querySelector(".profile-img");

const lightbox = document.createElement("div");
lightbox.classList.add("lightbox");

const imgClone = document.createElement("img");
lightbox.appendChild(imgClone);
document.body.appendChild(lightbox);

img.addEventListener("click", function () {
    lightbox.style.display = "flex";
    imgClone.src = this.src;
});

lightbox.addEventListener("click", function () {
    lightbox.style.display = "none";
});

// =========================
// SCROLL TO TOP
// =========================
const btn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}