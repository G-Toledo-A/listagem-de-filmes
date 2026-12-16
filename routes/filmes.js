import express from "express";
//rota ou router funciona como um mini app para o programa, é uma subrota para a rota principal
export const rota = express.Router();

//mostrará a itens cadastrados
rota.get("/lista", (req, res) => {
    res.send("Listagem");
});

//cadastrará novos itens na lista
rota.get("/cadastro", (req, res) => {
    res.send("Formulario");
});