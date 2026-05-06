let mensagem = "";

// for foi utilizado pois sabemos a quantidade exata de repetições.
for (let i = 10; i >= 1; i -= 1) {
    mensagem = `${mensagem} ${i}`;
}
alert(mensagem);