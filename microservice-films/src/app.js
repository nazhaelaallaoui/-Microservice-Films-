const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const { initRabbitMQ } = require('./rabbitmq/producer');
const filmController = require('./controllers/filmController');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// RabbitMQ init
initRabbitMQ()
  .then(() => console.log("RabbitMQ connecté"))
  .catch(console.error);

// route test simple
app.post('/api/films', filmController.addFilm);

const PORT = 3001;
app.listen(PORT, () => {
    console.log("Microservice Films lancé sur port", PORT);
});