<?php
require 'conexao.php';

$id = $_POST['id'] ?? null;
if (!$id) {
    http_response_code(400);
    echo json_encode(["erro" => "ID não informado"]);
    exit;
}

$fields = [];
$params = [':id' => $id];

if (isset($_POST['nome']))   { $fields[] = "nome = :nome"; $params[':nome'] = $_POST['nome']; }
if (isset($_POST['setor']))  { $fields[] = "setor = :setor"; $params[':setor'] = $_POST['setor']; }
if (isset($_POST['cargo']))  { $fields[] = "cargo = :cargo"; $params[':cargo'] = $_POST['cargo']; }
if (isset($_POST['tipo']))   { $fields[] = "tipo = :tipo"; $params[':tipo'] = $_POST['tipo']; }
if (isset($_POST['status'])) { $fields[] = "status = :status"; $params[':status'] = $_POST['status']; }

if (isset($_FILES['foto']) && $_FILES['foto']['error'] === UPLOAD_ERR_OK) {
    $tmp = $_FILES['foto']['tmp_name'];
    $foto_blob = file_get_contents($tmp);
    $foto_mime = $_FILES['foto']['type'] ?? mime_content_type($tmp);
    $fields[] = "foto_blob = :foto_blob";
    $fields[] = "foto_mime = :foto_mime";
    $params[':foto_blob'] = $foto_blob;
    $params[':foto_mime'] = $foto_mime;
}

if (count($fields) === 0) {
    echo json_encode(["status"=>"ok"]);
    exit;
}

$sql = "UPDATE colaboradores SET " . implode(", ", $fields) . " WHERE id = :id";
$stmt = $pdo->prepare($sql);
$stmt->execute($params);

echo json_encode(["status" => "ok"]);
