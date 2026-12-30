#!/bin/bash
FECHA=$(date +%Y%m%d_%H%M%S)
mkdir -p "$(dirname "$0")/../db/backups"
docker exec miapp_mariadb mysqldump -u root -p123 bd_ventas > "$(dirname "$0")/../db/backups/bd_ventas_${FECHA}.sql"
echo "Backup creado en db/backups/bd_ventas_${FECHA}.sql"
