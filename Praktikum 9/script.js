function ubahTema(e) {
    if (e.target.checked) {
        document.body.classList.replace("light", "dark");
        localStorage.setItem("tema", "dark");
    } else {
        document.body.classList.replace("dark", "light");
        localStorage.setItem("tema", "light");
    }
}

window.onload = function() {
    const tema = localStorage.getItem("tema") || "light";

    document.body.classList.add(tema);

    if (tema === "dark") {
        document.getElementById("toggle-dark").checked = true;
    }
};
