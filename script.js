// Pobranie modelu butelki
const model = document.querySelector("#butelka");

// Zmiana koloru tła
function zmienTlo(kolor) {
    document.body.style.backgroundColor = kolor;
}

// Uruchomienie obrotu
function uruchomObrot() {
    model.autoRotate = true;
}

// Zatrzymanie obrotu
function zatrzymajObrot() {
    model.autoRotate = false;
}

// Udostępnienie funkcji HTML
window.zmienTlo = zmienTlo;
window.uruchomObrot = uruchomObrot;
window.zatrzymajObrot = zatrzymajObrot;

