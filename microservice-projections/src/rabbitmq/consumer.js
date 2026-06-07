const amqp = require('amqplib');

let films = [];

async function startConsumer() {
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();

    await channel.assertQueue('films_queue', { durable: true });

    channel.consume('films_queue', (msg) => {
        if (msg !== null) {
            const film = JSON.parse(msg.content.toString());

            console.log("Film reçu :", film);

            films.push(film);

            channel.ack(msg);
        }
    });
}

function getFilms() {
    return films;
}

function getWeeklyPlanning() {
    const now = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(now.getDate() + 7);

    return films
        .filter(f => {
            const d = new Date(f.date_projection);
            return d >= now && d <= nextWeek;
        })
        .sort((a, b) => new Date(a.date_projection) - new Date(b.date_projection));
}

module.exports = {
    startConsumer,
    getFilms,
    getWeeklyPlanning
};