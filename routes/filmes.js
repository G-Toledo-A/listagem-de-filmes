import express from "express";
//rota ou router funciona como um mini app para o programa, é uma subrota para a rota principal
//é preciso exportar a variavel q carrega a rota do arquivo
export const rota = express.Router();

/* não funciona assim
rota.get("./", (req, res) => {
    //obriga tudo q for d "filmes" carregar a página certa
    res.render('index', { text: "User" });
})
*/

//mostrará a itens cadastrados
rota.get("/lista", (req, res) => {
    res.send("Listagem");
});

//cadastrará novos itens na lista
rota.get("/cadastro", (req, res) => {
    res.send("Formulario");
});