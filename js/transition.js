// Transition entre les pages
document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("a");

    links.forEach(link => {
        link.addEventListener("click", event => {
            const href = link.getAttribute("href");

            // ignorer les ancres internes (#)
            if (href && !href.startsWith("#")) {
                event.preventDefault();
                document.body.classList.add("fade-out");

                setTimeout(() => {
                    window.location.href = href;
                }, 400);
            }
        });
    });
});
