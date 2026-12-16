import express from "express";
import cors from "cors";

const app = express();

//handlers
app.use(
    cors()
);

app.set('view engine','ejs');

//porta
const port = 3500;

//rota de página inicial
app.get("/", (req, res) => {
    try{
        //exibe uma página de texto, precisa de um 
        res.render('index');
    }
    catch{

    }
});

app.listen(port, () => {
    console.log("ouvindo:",port);
});