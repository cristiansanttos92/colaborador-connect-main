<?php
require 'conexao.php';

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['id'])) {
    http_response_code(400);
    echo json_encode(["erro" => "ID não informado"]);
    exit;
}

// Buscar foto_url antes de excluir
$stmt = $pdo->prepare("SELECT foto_url FROM colaboradores WHERE id = :id");
$stmt->execute([':id' => $data['id']]);
$row = $stmt->fetch();

if ($row && !empty($row['foto_url'])) {
    // Se foto_url aponta para /uploads/filename, removemos o arquivo localmente
    $parts = explode('/', $row['foto_url']);
    $file = end($parts);
    $uploadsPath = __DIR__ . '/uploads/' . $file;
    if (is_file($uploadsPath)) {
        @unlink($uploadsPath);
    }
}

$stmt = $pdo->prepare("DELETE FROM colaboradores WHERE id = :id");
$stmt->execute([':id' => $data['id']]);

echo json_encode(["status" => "ok"]);
