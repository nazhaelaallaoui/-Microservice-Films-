const { getFilms, getWeeklyPlanning } = require('../rabbitmq/consumer');

exports.getFilms = (req, res) => {
    res.json(getFilms());
};

exports.getPlanning = (req, res) => {
    res.json(getWeeklyPlanning());
};