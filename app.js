// Dichiariamo il framework
const express = require("express");
// Dichiaro l'istanza di express
const app = express();
// Dichiamo la porta da usare
const port = 3000;

//  dichiaro il middleware static di express (per rendere disponibile i file statici) in questo caso img 
app.use(express.static("public"));

// Importo la rotta della pagina principale index /
app.get("/", (req, res) => {
    res.send("<h1>Server del mio blog</h1>")
})

app.get("/bacheca", (req, res) => {

    // Creo l'array di oggetti (creazione della api da richiamare in pagina)
    const recipes = [
        {
            title: "ciambellone",
            content: "Un dolce soffice e genuino, perfetto per la colazione o la merenda di tutti i giorni.",
            // lo slash/ si può inserire o togliere, poi andrà gestito nella chiamata api
            img: "/images/ciambellone.jpeg",
            tag: ["ciambellone", "dolce", "colazione", "farina", "uova"]
        },
        {
            title: "cracker alla barbabietola",
            content: "Snack alternativo per un aperitivo.",
            img: "/images/cracker_barbabietola.jpeg",
            tag: ["cracker", "barbabietola", "aperitivo", "snack", "vegetariano"]
        },
        {
            title: "pane fritto dolce",
            content: "Un dolce povero della tradizione, semplice e irresistibile, con zucchero e un tocco di cannella.",
            img: "/images/pane_fritto_dolce.jpeg",
            tag: ["pane fritto", "dolce", "tradizione", "zucchero", "merenda"]
        },
        {
            title: "pasta alla barbabietola",
            content: "Un primo piatto colorato e cremoso, perfetto per stupire con gusto e semplicità.",
            img: "/images/pasta_barbabietola.jpeg",
            tag: ["pasta", "barbabietola", "primo piatto", "vegetariano", "colorato"]
        },
        {
            title: "torta paesana",
            content: "Un dolce rustico della tradizione lombarda a base di pane raffermo, cacao e latte.",
            img: "/images/torta_paesana.jpeg",
            tag: ["torta paesana", "dolce", "pane raffermo", "tradizione", "cacao"]
        }
    ]

    res.json(recipes)
})


// Il server è in ascolto per la porta 
app.listen(port, () => {
    // Questa potrebbe non esserci 
    console.log(`Esempio di ascolto ${port}`);

})