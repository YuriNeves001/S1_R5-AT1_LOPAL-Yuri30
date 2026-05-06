let menu;
// do while, ele é utilizado da seguinte maneira: do - executa pelo menos uma vez; while - faça enquanto.
do {
    menu = Number(prompt(`1 - Inserir produto
2 - Listar produto
3 - Sair`));
}
while (menu != 3)
alert("Sistema encerrado.");