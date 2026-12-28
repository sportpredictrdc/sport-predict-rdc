const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "SPORT PREDICT RDC",
    message: "Le serveur fonctionne !",
    status: "OK"
  });
});

module.exports = app;
