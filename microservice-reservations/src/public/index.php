<?php

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Slim\Factory\AppFactory;

require __DIR__ . '/../../vendor/autoload.php';

$app = AppFactory::create();

$app->addBodyParsingMiddleware();

/*
    POST /api/reservations
    Créer une réservation
*/
$app->post('/api/reservations', function (Request $request, Response $response) {

    $data = $request->getParsedBody();

    // Validation
    if (empty($data['id_film']) || empty($data['id_utilisateur'])) {
        $response->getBody()->write(json_encode([
            'error' => 'Données manquantes'
        ]));
        return $response->withStatus(400)->withHeader('Content-Type', 'application/json');
    }

    // Simulation réservation
    $reservation = [
        'id' => uniqid(),
        'id_film' => $data['id_film'],
        'id_utilisateur' => $data['id_utilisateur'],
        'date_reservation' => date('Y-m-d H:i:s')
    ];

    $response->getBody()->write(json_encode($reservation));

    return $response->withHeader('Content-Type', 'application/json')
                    ->withStatus(201);
});

$app->run();