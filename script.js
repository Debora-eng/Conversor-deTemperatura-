function converter() {
    let celsius = document.getElementById("celsius").value;

    if (celsius === "") {
        document.getElementById("resultado").innerText = "Digite um valor!";
        return;
    }

    let fahrenheit = (celsius * 9/5) + 32;

    document.getElementById("resultado").innerText =
        celsius + " °C = " + fahrenheit.toFixed(2) + " °F";
}