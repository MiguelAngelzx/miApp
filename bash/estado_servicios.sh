#!/bin/bash
echo "=== Contenedores activos ==="
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
echo ""
echo "=== Probando API REST (GET usuarios) ==="
curl -s http://127.0.0.1:8081/usuarios.php | head -c 300
echo ""
