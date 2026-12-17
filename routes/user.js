import express from "express";

//rota ou router funciona como um mini app para o programa, é uma subrota para a rota principal
//é preciso exportar a variavel q carrega a rota do arquivo
export const rota = express.Router();


rota.get("/", (req, res) => {
    //todas as requesições mostram qual rota está sendo usada
    console.log("mostrando /user");
    //todas as requesições carregam essa página
    res.render("index2", { titulo_pagina: "Filmes" });
});

//cadastrará novos itens na lista
rota.post("/cadastro", (req, res) => {
    //pega os dados do formulário
});

//mostrará a itens cadastrados
rota.get("/lista", (req, res) => {
    
});
