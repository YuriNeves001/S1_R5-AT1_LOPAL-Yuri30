// qtd = quantidade
let qtd;
let total = 0;
let i = 0;
do {
    qtd = Number(prompt("Digite números e caso queira parar, digite o número 0."));
    if(isNaN(qtd)){
        alert("Valor inválido inserido!")
    }else if(qtd != 0){
        i = i + 1
        total = total + qtd
    }

}
while (qtd != 0) 
alert(`A soma final foi ${total}.
${i} foram somados.
a média é ${(total/i).toFixed(2)}.`)