// Dichiariamo il framework
const express = require("express");
// Dichiaro l'istanza di express
const app = express();
// Dichiamo la porta da usare
const port = 3000;

// Import modulo router posts
const postsRouter = require("./routers/posts")


//  dichiaro il middleware static di express (per rendere disponibile i file statici) in questo caso img 
app.use(express.static("public"));

// Importo la rotta della pagina principale index /
app.get("/", (req, res) => {
    res.send("<h1>Server del mio blog</h1>")
})


// Rotte per recipe
app.use("/posts", postsRouter)

// Il server è in ascolto per la porta 
app.listen(port, () => {
    // Questa potrebbe non esserci 
    console.log(`Esempio di ascolto ${port}`);

})