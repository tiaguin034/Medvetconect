<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

require_once '../config/database.php';
require_once '../classes/Usuario.php';

$database = new Database();
$db = $database->getConnection();
$usuario = new Usuario($db);

// pega o método HTTP
$method = $_SERVER['REQUEST_METHOD'];

// rota de LOGIN
if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    if (isset($data->action) && $data->action === "login") {
        if (!empty($data->email) && !empty($data->senha)) {
            if ($usuario->login($data->email, $data->senha)) {
                echo json_encode([
                    "success" => true,
                    "message" => "Login realizado com sucesso",
                    "usuario" => [
                        "id" => $usuario->id,
                        "nome" => $usuario->nome,
                        "email" => $usuario->email,
                        "perfil" => $usuario->perfil
                    ]
                ]);
            } else {
                echo json_encode([
                    "success" => false,
                    "message" => "E-mail ou senha incorretos"
                ]);
            }
        } else {
            echo json_encode([
                "success" => false,
                "message" => "Informe e-mail e senha"
            ]);
        }
        exit;
    }

    // rota de CADASTRO
    if (isset($data->action) && $data->action === "cadastro") {
        $usuario->nome = $data->nome ?? '';
        $usuario->email = $data->email ?? '';
        $usuario->senha = $data->senha ?? '';
        $usuario->perfil = $data->perfil ?? 'tutor';
        $usuario->telefone = '';
        $usuario->endereco = '';
        $usuario->cidade = '';
        $usuario->estado = '';
        $usuario->cep = '';

        if ($usuario->criar()) {
            echo json_encode([
                "success" => true,
                "message" => "Usuário criado com sucesso",
                "usuario_id" => $usuario->id
            ]);
        } else {
            echo json_encode([
                "success" => false,
                "message" => "Erro ao criar usuário (talvez e-mail já exista)"
            ]);
        }
        exit;
    }
}

// se não for nenhuma rota
echo json_encode([
    "success" => false,
    "message" => "Rota inválida ou método não permitido"
]);
exit;

