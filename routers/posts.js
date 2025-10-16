// Dichiariamo il framework
const express = require("express");
// Dichiaro l'istanza di express
const router = express.Router();

// Rotte di CRUD per le ricette
// Index pagina iniziale
router.get("/", function (req, res) {
    res.send("Lista delle ricette")
});

// Show
router.get("/:id", function (req, res) {
    res.send("Lista della ricetta" + req.params.id);
});

// Store
router.post("/", function (req, res) {
    res.send("Aggiunta ricetta")
});

// Update
router.put("/:id", function (req, res) {
    res.send("Aggiorna la ricetta" + req.params.id);
});

// Modify
router.patch("/:id", function (req, res) {
    res.send("Modifica ricetta parzialmente" + req.params.id);
});

// Destroy
router.delete("/:id", function (req, res) {
    res.send("Cancella ricetta" + req.params.id);
});

// Esporto i crud

module.exports = router;