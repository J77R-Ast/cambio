// app.js
// Conversor básico con alert, estilo dev junior

class ConversorMonedas {
	constructor(tasas) {
		this.tasas = tasas; // tasas respecto a USD
	}

	convertir(cantidad, desde, hasta) {
		let valor = parseFloat(cantidad);

		if (isNaN(valor)) {
			return NaN;
		}

		// convertir primero a USD
		let enUsd = valor / this.tasas[desde];
		let resultado = enUsd * this.tasas[hasta];
		return resultado;
	}
}

document.addEventListener("DOMContentLoaded", function() {
	// tasas fijas (ejemplo)
	let tasas = {
		"USD": 1,
		"MXN": 18.5,
		"EUR": 0.92,
		"GBP": 0.78
	};

	let conversor = new ConversorMonedas(tasas);

	// obtener elementos
	let boton = document.getElementById("convert");
	let cantidadEl = document.getElementById("amount");
	let desdeEl = document.getElementById("from");
	let hastaEl = document.getElementById("to");

	boton.addEventListener("click", function(e) {
		e.preventDefault();

		let cantidad = cantidadEl.value;
		let desde = desdeEl.value;
		let hasta = hastaEl.value;

		if (cantidad === "" || Number(cantidad) <= 0) {
			alert("Ingrese una cantidad válida");
			return;
		}

		let resultado = conversor.convertir(cantidad, desde, hasta);

		if (isNaN(resultado)) {
			alert("Error en la conversión");
			return;
		}

		// formato simple sin Intl
		let texto = cantidad + " " + desde + " = " + resultado.toFixed(2) + " " + hasta;
		alert(texto);
	});
});
