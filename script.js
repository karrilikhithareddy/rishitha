function nextPage() {
    const currentPage = document.querySelector(".page.active");
    const next = currentPage.nextElementSibling;

    if (next && next.classList.contains("page")) {
        currentPage.classList.remove("active");
        next.classList.add("active");
        window.scrollTo(0, 0);
    }
}

function previousPage() {
    const currentPage = document.querySelector(".page.active");
    const previous = currentPage.previousElementSibling;

    if (previous && previous.classList.contains("page")) {
        currentPage.classList.remove("active");
        previous.classList.add("active");
        window.scrollTo(0, 0);
    }
}

