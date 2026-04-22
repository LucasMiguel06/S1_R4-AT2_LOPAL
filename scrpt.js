let numero = Number(prompt("digite um numero:"));

if (isNaN(numero)) { 
    alert("Isso não é um numero valido") 
} else if (numero % 2 == 0) {
    alert("O numero que voce escreveu é par")
} else {
    alert("O numero que voce escreveu é impar")
}

