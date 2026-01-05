<?php
require 'conexao.php';

// Suporta multipart/form-data (upload) ou JSON
$nome = $_POST['nome'] ?? null;
$matricula = $_POST['matricula'] ?? null;

if (!$nome || !$matricula) {
    http_response_code(400);
    echo json_encode(["erro" => "Dados obrigatórios ausentes"]);
    exit;
}

$id = bin2hex(random_bytes(16));
$foto_blob = null;
$foto_mime = null;

if (isset($_FILES['foto']) && $_FILES['foto']['error'] === UPLOAD_ERR_OK) {
    $tmp = $_FILES['foto']['tmp_name'];
    $foto_blob = file_get_contents($tmp);
    $foto_mime = $_FILES['foto']['type'] ?? mime_content_type($tmp);
}

$stmt = $pdo->prepare("
  INSERT INTO colaboradores
  (id, nome, matricula, setor, cargo, tipo, status, foto_blob, foto_mime)
  VALUES
  (:id, :nome, :matricula, :setor, :cargo, :tipo, :status, :foto_blob, :foto_mime)
");

$stmt->execute([
  ':id'        => $id,
  ':nome'      => $nome,
  ':matricula' => $matricula,
  ':setor'     => $_POST['setor'] ?? null,
  ':cargo'     => $_POST['cargo'] ?? null,
  ':tipo'      => $_POST['tipo'] ?? null,
  ':status'    => $_POST['status'] ?? 'Ativo',
  ':foto_blob' => $foto_blob,
  ':foto_mime' => $foto_mime,
]);

echo json_encode(["status" => "ok", "id" => $id]);
