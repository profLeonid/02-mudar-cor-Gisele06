"use strict"

const botaoTrocarCor = document.getElementById("botao-trocar-cor");
const botaoVerde = document.getElementById("botao-verde");
const botaoVermelho = document.getElementById("botao-vermelho");


function trocarCor(){
    const corUsuario = document.getElementById("cor-usuario").value
    document.documentElement.style.setProperty("--color-bg",  corUsuario)

    if(corUsuario == "verde escuro"){
        document.documentElement.style.setProperty("--color-bg",  "#4f784e")
    }else if(corUsuario == "bege"){
        document.documentElement.style.setProperty("--color-bg",  "#f6f3c2")
    }else if(corUsuario == "rosa escuro"){
        document.documentElement.style.setProperty("--color-bg",  "#e7204e")
    }
    
}


function mudarCorVerde() {
    document.documentElement.style.setProperty("--color-bg", "green");
}

function mudarCorVermelho() {
    document.documentElement.style.setProperty("--color-bg", "red");
}

// Adicionando os event listeners
botaoTrocarCor.addEventListener('click', trocarCor);
botaoVerde.addEventListener('click', mudarCorVerde);
botaoVermelho.addEventListener('click', mudarCorVermelho);

