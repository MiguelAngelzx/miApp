CREATE DATABASE IF NOT EXISTS bd_ventas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bd_ventas;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apePaterno VARCHAR(100) NOT NULL,
    apeMaterno VARCHAR(100) NOT NULL,
    user VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    estado TINYINT(1) DEFAULT 1
);

INSERT INTO usuarios (nombre, apePaterno, apeMaterno, user, password, estado) VALUES
('Miguel', 'Herrera', 'Martinez', 'mherrera', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 1);
