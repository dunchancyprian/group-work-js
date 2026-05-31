
// =========================
// SKILL TOGGLE FUNCTION
// =========================
// Toggle skill details when skill item is clicked
document.querySelectorAll(".skill-item").forEach(function(item) {
    item.addEventListener("click", function () {
        this.classList.toggle("active");
    });
});


// =========================
// BIOGRAPHY READ MORE TOGGLE
// =========================
// Expand/collapse biography text
function toggleBio() {
    let bio = document.getElementById("bio");

    if (bio.style.maxHeight) {
        bio.style.maxHeight = null;
    } else {
        bio.style.maxHeight = "100px";
    }
}


// =========================
// HOBBY READ MORE TOGGLE
// =========================
// Show full or short hobby text
function toggleHobby() {
    let hobby = document.getElementById("hobbyText");
    hobby.classList.toggle("short");
}


// =========================
// EDUCATION TABLE SORT
// =========================
// Sort table rows by Year column
function sortTable() {
    let table = document.getElementById("eduTable");
    let rows = Array.from(table.rows).slice(1);

    let sortedRows = rows.sort(function (a, b) {
        return a.cells[2].innerText - b.cells[2].innerText;
    });

    sortedRows.forEach(row => table.appendChild(row));
}


// =========================
// LIGHTBOX IMAGE VIEWER
// =========================
// Open image in full-screen overlay
function openImage(img) {
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightboxImg").src = img.src;
}

// Close lightbox
function closeImage() {
    document.getElementById("lightbox").style.display = "none";
}


// =========================
// SCROLL TO TOP BUTTON
// =========================
// Show button when scrolling down
window.onscroll = function () {
    let btn = document.getElementById("topBtn");

    if (document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

// Scroll smoothly to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =========================
// DARK / LIGHT MODE TOGGLE
// =========================
// Toggle dark mode class on body
function toggleMode() {
    document.body.classList.toggle("dark-mode");
}