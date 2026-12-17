# Como executar

# Explicações sobre "Express"

## Estrutura de pastas e arquivos

### Geral
Treino_express/
├── public/     # guarda arquivos estaticos / fixos / que não mudam(js, css, imagens, etc, ...)
├── routes/     # organiza as diferentes rotas / requisições
├── views/      # arquivos de mostragem pro usuário (html, ejs, pug, jade, texto no geral...)
└── server.js   # Express servindo a pasta public e as rotas /api/...

#### Raiz

Treino_express/
├── 
└── 

index.js {

Ao colocar ".use" o programa rodará com o middleware inserido, nesse caso, ele mostrará a data da execução inicial do sistema. Middleware são códigos que rodam a cada requisição do sistema. Exemplo:

app.use((req, res, next) => {
    console.log('Time:', Date.now());
    next();
});

O código acima faz com que a data de execução da requisição seja mostrara a cada requisito.

}

#### public

public/
├── CSS
|   ├── style.css       # (Opcional) Seus estilos extras além do Bootstrap
│   └── script.js       # (Opcional) Seu JS do front-end (fetch, eventos)
├── JS
|   └── ...
└── images
    └── ...

#### routes

routes/
├── user.js
└── ...

#### views

views/
├── partials/
|   ├── body.html
|   └── head.html
└── index.ejs

# lembrar
fazer com que varias rotas se tratem da mesma página