const ekran = document.getElementById('ekran');

function ekranaYaz(input) {
    ekran.value += input;
}

function ekraniTemizle() {
    ekran.value = "";
}

function sil() {
    ekran.value = ekran.value.slice(0, -1);
}

function hesapla() {
    try {
        ekran.value = eval(ekran.value);
    }
    catch (error) {
        ekran.value = "Hata";
    }
}

document.addEventListener('keydown', function(event){

    const tus = event.key;

    if ("0123456789+-*/." .includes(tus)) {
        ekranaYaz(tus);
    }

    else if (tus === "Enter" || tus === "=") {
        hesapla();
    }

    else if (tus === "Backspace") {
        sil();
    }

    else if (tus === "Escape") {
        ekraniTemizle();
    }
});