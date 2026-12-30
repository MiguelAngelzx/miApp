<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents("php://input"), true);

switch ($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            $stmt = $pdo->prepare("SELECT id, nombre, apePaterno, apeMaterno, user, estado FROM usuarios WHERE id = ?");
            $stmt->execute([$_GET['id']]);
            $usuario = $stmt->fetch();
            if ($usuario) {
                echo json_encode($usuario);
            } else {
                http_response_code(404);
                echo json_encode(["error" => "Usuario no encontrado"]);
            }
        } else {
            $stmt = $pdo->query("SELECT id, nombre, apePaterno, apeMaterno, user, estado FROM usuarios ORDER BY id DESC");
            echo json_encode($stmt->fetchAll());
        }
        break;

    case 'POST':
        if (!isset($input['nombre'], $input['apePaterno'], $input['apeMaterno'], $input['user'], $input['password'])) {
            http_response_code(400);
            echo json_encode(["error" => "Faltan campos obligatorios"]);
            exit;
        }
        try {
            $estado = isset($input['estado']) ? (int)$input['estado'] : 1;
            $hash = password_hash($input['password'], PASSWORD_DEFAULT);
            $stmt = $pdo->prepare("INSERT INTO usuarios (nombre, apePaterno, apeMaterno, user, password, estado) VALUES (?, ?, ?, ?, ?, ?)");
            $stmt->execute([$input['nombre'], $input['apePaterno'], $input['apeMaterno'], $input['user'], $hash, $estado]);
            http_response_code(201);
            echo json_encode(["mensaje" => "Usuario registrado", "id" => $pdo->lastInsertId()]);
        } catch (PDOException $e) {
            http_response_code(400);
            echo json_encode(["error" => "No se pudo registrar: " . $e->getMessage()]);
        }
        break;

    case 'PUT':
        if (!isset($input['id'], $input['nombre'], $input['apePaterno'], $input['apeMaterno'], $input['user'])) {
            http_response_code(400);
            echo json_encode(["error" => "Faltan campos obligatorios para actualizar"]);
            exit;
        }
        try {
            $estado = isset($input['estado']) ? (int)$input['estado'] : 1;
            if (!empty($input['password'])) {
                $hash = password_hash($input['password'], PASSWORD_DEFAULT);
                $stmt = $pdo->prepare("UPDATE usuarios SET nombre=?, apePaterno=?, apeMaterno=?, user=?, password=?, estado=? WHERE id=?");
                $stmt->execute([$input['nombre'], $input['apePaterno'], $input['apeMaterno'], $input['user'], $hash, $estado, $input['id']]);
            } else {
                $stmt = $pdo->prepare("UPDATE usuarios SET nombre=?, apePaterno=?, apeMaterno=?, user=?, estado=? WHERE id=?");
                $stmt->execute([$input['nombre'], $input['apePaterno'], $input['apeMaterno'], $input['user'], $estado, $input['id']]);
            }
            echo json_encode(["mensaje" => "Usuario actualizado"]);
        } catch (PDOException $e) {
            http_response_code(400);
            echo json_encode(["error" => "No se pudo actualizar: " . $e->getMessage()]);
        }
        break;

    case 'DELETE':
        $id = $_GET['id'] ?? ($input['id'] ?? null);
        if (!$id) {
            http_response_code(400);
            echo json_encode(["error" => "Se requiere el id del usuario"]);
            exit;
        }
        $stmt = $pdo->prepare("DELETE FROM usuarios WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode(["mensaje" => "Usuario eliminado"]);
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
        break;
}
