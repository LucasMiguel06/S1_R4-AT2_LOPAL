let valor = Number(prompt("Digite o valor da sua compra"));

let desconto, cashBack;
if(valor >= 150) {
    desconto = valor - (valor *2/100);
    alert("O valor da sua compra passou de 150 ,agora ira descontar e tera um novo valor de: " + desconto);
} else {
    cashBack = valor *2/100;
    alert("O valor da sua compra não passou de 150 reais, então voce tera um cashBack de: " + cashBack.toFixed(2)); 
}