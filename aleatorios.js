function generarNumeroAleatorio() {

    let numeroAleatorio;

    numeroAleatorio = Math.floor(Math.random() * 100) + 1;

    return numeroAleatorio;
}


function generarAleatorios() {

    let aleatorios = [];
    let cantidad;
    let numeroGenerado;

    cantidad = recuperarInt("txtCantidad");

    if (isNaN(cantidad)) {

        alert("Debe ingresar un número.");
        return;

    }

    if (cantidad < 5 || cantidad > 20) {

        alert("La cantidad debe estar entre 5 y 20.");
        return;

    }

    for (let indice = 0; indice < cantidad; indice++) {

        console.log(indice);

        numeroGenerado = generarNumeroAleatorio();

        aleatorios.push(numeroGenerado);

    }

    mostrarResultados(aleatorios);

}


function mostrarResultados(arregloNumeros) {

    let contenidoTabla;

    contenidoTabla = "<table border='1'>";

    contenidoTabla = contenidoTabla +
        "<tr>" +
        "<th>Índice</th>" +
        "<th>Número aleatorio</th>" +
        "</tr>";

    for (
        let indice = 0;
        indice < arregloNumeros.length;
        indice++
    ) {

        contenidoTabla = contenidoTabla +
            "<tr>" +
            "<td>" + indice + "</td>" +
            "<td>" + arregloNumeros[indice] + "</td>" +
            "</tr>";

    }

    contenidoTabla = contenidoTabla + "</table>";

    mostrarTexto("divResultados", "");

    document.getElementById("divResultados").innerHTML =
        contenidoTabla;

}