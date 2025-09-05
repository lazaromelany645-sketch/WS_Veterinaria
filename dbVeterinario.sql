create database veterinaria;
use veterinario;

CREATE TABLE mascotas(
	id 		int auto_increment primary key,
    nombre	varchar(40) not null,
    tipo	enum("perro", "gato") not null,
    raza	varchar(40) not null,
    color	varchar(40) not null,
    peso	decimal(5.2) not null,
    genero	enum("hembra", "macho")
)ENGINE = INNODB;

INSERT INTO mascotas (nombre, tipo, raza, color, peso, genero) VALUES
('Luna', 'gato', 'Siames', 'blanco', 4.25, 'hembra'),
('Max', 'perro', 'Labrador', 'negro', 5.20, 'macho'),
('Mia', 'gato', 'Persa', 'gris', 3.80, 'hembra');

SELECT * FROM mascotas;