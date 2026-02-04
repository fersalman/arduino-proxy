
import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const FIREBASE_URL = "https://arduino-dht11-2e4e8-default-rtdb.europe-west1.firebasedatabase.app";
const API_KEY = "JT4tEJE1QQsOk3Dcz7vXfpDpc9UFBlzRYaVjcXhE";

app.get("/data", async (req, res) => {
  const temp = req.query.temp;
  const hum = req.query.hum;

  if (!temp || !hum) {
    return res.status(400).send("Faltan parámetros");
  }

  const data = {
    temperatura: Number(temp),
    humedad: Number(hum)
  };

  const url = `${FIREBASE_URL}/sensores.json?auth=${API_KEY}`;

  try {
    await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    res.send("OK");
  } catch (err) {
    res.status(500).send("Error enviando a Firebase");
  }
});

app.listen(3000, () => console.log("Servidor funcionando"));