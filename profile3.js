
// SKILLS TOGGLE
document.querySelectorAll(".skill-item").forEach(item => {
    item.addEventListener("click", function () {
        this.classList.toggle("active");
    });
});

// BIO TOGGLE
function toggleBio() {
    document.getElementById("bio").classList.toggle("short");
}

// HOBBY TOGGLE
function toggleHobby() {
    document.getElementById("hobbyText").classList.toggle("short");
}

// TABLE SORT
function sortTable() {
    let table = document.getElementById("eduTable");
    let rows = Array.from(table.rows).slice(1);

    rows.sort((a, b) => a.cells[2].innerText - b.cells[2].innerText)
        .forEach(row => table.appendChild(row));
}

// LIGHTBOX
function openImage(img) {
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightboxImg").src = img.src;
}

function closeImage() {
    document.getElementById("lightbox").style.display = "none";
}

// SCROLL BUTTON
window.onscroll = function () {
    let btn = document.getElementById("topBtn");

    if (document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// DARK MODE
function toggleMode() {
    document.body.classList.toggle("dark-mode");
}