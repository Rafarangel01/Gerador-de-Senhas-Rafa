function gerarSenha(){

    const caracteres =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!";


    let senha="";


    for(let i=0;i<12;i++){

        senha += caracteres[
            Math.floor(Math.random()*caracteres.length)
        ];

    }


    document.getElementById("senha").value = senha;

}



function copiarSenha(){

    let campo =
    document.getElementById("senha");


    if(campo.value === ""){

        alert("Gere uma senha primeiro 💜");
        return;

    }


    navigator.clipboard.writeText(campo.value);


    alert("Senha copiada com sucesso ✨");

}