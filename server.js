import express from "express"; //importação do modulo do express
import cors from "cors";       //importação do modulo do cors

import {rota as usu_rout} from "./routes/user.js";

//inicialização+configuração
const app = express(); //.......definição do programa
app.use(cors()); //.............handlers
app.set('view engine','ejs'); //definição do view engine, para carregar páginas(html)
const port = 3500; //...........porta

app.use(express.static("public/"));

//rotas secundarias
//todas as rotas dentro do arquivo serão igual '/nome/rotaDoArquivo'
app.use('/user', usu_rout); 

//rota de página inicial
app.get("/", (req, res) => {
    try{
        console.log("mostrando o Index");
        //exibe uma página de texto, precisa de uma "view engine" pra funcionar
        res.render('index', { titulo_pagina: "Filmes" });
    }
    catch{
        window.alert("algo deu errado");
    }
});

//carrega o servidor e diz qual porta escutar
app.listen(port, () => {
    console.log("ouvindo:",port);
});