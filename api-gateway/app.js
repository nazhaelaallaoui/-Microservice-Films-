const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

app.use(cors());
app.use(morgan('dev'));

console.log("API Gateway démarré");

// Microservice Films
app.use('/films', createProxyMiddleware({
    target: 'http://localhost:3001',
    changeOrigin: true
}));

//  Microservice Projections
app.use('/projections', createProxyMiddleware({
    target: 'http://localhost:3002',
    changeOrigin: true
}));

// Microservice Reservations (PHP)
app.use('/reservations', createProxyMiddleware({
    target: 'http://localhost:3003',
    changeOrigin: true
}));
app.get('/', (req, res) => {
    res.json({
        message: "API Gateway fonctionne ",
        routes: {
            films: "http://localhost:3000/films",
            projections: "http://localhost:3000/projections",
            reservations: "http://localhost:3000/reservations"
        }
    });
});
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});