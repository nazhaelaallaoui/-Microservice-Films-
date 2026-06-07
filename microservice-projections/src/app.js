const express = require('express');
const cors = require('cors');

const { startConsumer } = require('./rabbitmq/consumer');
const projectionController = require('./controllers/projectionController');

const app = express();

app.use(cors());
app.use(express.json());

// start RabbitMQ consumer
startConsumer()
  .then(() => console.log("Consumer RabbitMQ démarré"))
  .catch(console.error);

// routes
app.get('/api/projections/films', projectionController.getFilms);
app.get('/api/projections/planning', projectionController.getPlanning);

const PORT = 3002;

app.listen(PORT, () => {
    console.log("Microservice Projections lancé sur port", PORT);
});