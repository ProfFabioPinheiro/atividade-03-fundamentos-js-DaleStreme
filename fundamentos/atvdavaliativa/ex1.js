const valorProduto = 60.00;
const desconto = 20

function valorInicial(valor){
    return "O valor original do produto é: R$" + valor;
}

function vlDesconto(percentual ){
    return "O  desconto é de: " + percentual + "%";
}

function valorFinal(valor, percentual){
    const valorDesconto = valor * (percentual / 100);
    const valorFinal = valor - valorDesconto;
    return "O valor final do produto é de: R$ "  + valorFinal;
}

console.log(valorInicial(valorProduto));
console.log(vlDesconto(desconto));
console.log(valorFinal(valorProduto, desconto));