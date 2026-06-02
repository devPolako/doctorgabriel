function scrollToDocs() {
    const documentos = document.getElementById("documentos");

    if (documentos) {
        documentos.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

function openDocument(filePath) {
    const normalizedFilePath = filePath.replace(/\\/g, '/');

    if (window.location.protocol === 'file:') {
        const absoluteUrl = new URL(normalizedFilePath, window.location.href).href;
        window.open(absoluteUrl, '_blank');
        return;
    }

    const absoluteUrl = new URL(normalizedFilePath, window.location.origin + '/').href;
    const viewerUrl = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(absoluteUrl)}`;
    window.open(viewerUrl, '_blank');
}

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".card");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }

        });

    }, {
        threshold: 0.1
    });

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = "all 0.8s ease";

        observer.observe(card);

    });

});