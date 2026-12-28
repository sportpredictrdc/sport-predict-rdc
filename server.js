module.exports = (req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");

  res.end(JSON.stringify({
    app: "SPORT PREDICT RDC",
    message: "Le serveur fonctionne !",
    status: "OK"
  }));
};
