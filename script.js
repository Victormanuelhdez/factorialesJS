function calcularFactorial(num) {
    if (num === 0 || num === 1) return 1;
    let resultado = 1;
    for (let i = 2; i <= num; i++) {
        resultado *= i;
    }
    return resultado;
}


function ejecutarPrograma() {
    let entrada;
    let numero;

    while (true) {
        entrada = prompt("Por favor, ingresa un número para calcular su factorial:");
        
    
        numero = Number(entrada);

        if (!isNaN(numero) && entrada !== null && entrada.trim() !== "" && numero >= 0) {
            break; 
        } else {
            alert("Error: Debes ingresar un número válido (entero no negativo).");
        }
    }


    const resultadoFinal = calcularFactorial(numero);
    
    console.log(`El factorial de ${numero} es: ${resultadoFinal}`);
    alert(`El factorial de ${numero} es: ${resultadoFinal}`);
    

    document.body.innerHTML += `<h2>Resultado: ${resultadoFinal}</h2>`;
}


ejecutarPrograma();