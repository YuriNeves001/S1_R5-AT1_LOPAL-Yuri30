let numero = Number(prompt("Digite um número"));
let mensagem = "";

for(let i = 1; i <= 10; i++){
    mensagem = `${mensagem}${i} x ${numero} = ${numero*i}
`;
    alert(mensagem);
}