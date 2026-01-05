<?php
require 'conexao.php';

$stmt = $pdo->query("
  SELECT id, nome, matricula, setor, cargo, tipo, status, created_at as data_admissao, created_at as data_nascimento, updated_at,
    CASE WHEN foto_blob IS NOT NULL THEN CONCAT('get_foto.php?id=', id) ELSE NULL END AS foto_url
  FROM colaboradores
  ORDER BY nome
");

$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Detecta a URL base da API para corrigir o erro 404 (caminho relativo incorreto no frontend)
$protocol = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http");
$base = $protocol . "://" . $_SERVER['HTTP_HOST'] . dirname($_SERVER['SCRIPT_NAME']);

foreach ($rows as &$r) {
  if ($r['foto_url']) {
    // Concatena a base (ex: http://servidor/api) com o script da foto
    $r['foto_url'] = $base . '/' . $r['foto_url'];
  }
}

echo json_encode($rows, JSON_UNESCAPED_UNICODE);
