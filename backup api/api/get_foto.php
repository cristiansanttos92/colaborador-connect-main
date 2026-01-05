<?php
require 'conexao.php';

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    exit;
}

$stmt = $pdo->prepare(
  "SELECT foto_blob, foto_mime FROM colaboradores WHERE id = :id"
);
$stmt->execute([':id' => $id]);
$foto = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$foto || !$foto['foto_blob']) {
    http_response_code(404);
    exit;
}

header("Content-Type: {$foto['foto_mime']}");
echo $foto['foto_blob'];
