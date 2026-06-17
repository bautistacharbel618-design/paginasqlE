document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const currentTitle = document.getElementById('current-title');
    const visualGuide = document.getElementById('visual-guide');
    const visualGuide2 = document.getElementById('visual-guide-2');
    const placeholderCard = document.getElementById('placeholder-card');
    const placeholderText = document.getElementById('placeholder-text');
    
    // Capturamos el contenedor dinámico de texto
    const dynamicTextContainer = document.getElementById('dynamic-text-container');

    const imagenesPorTema = {
        1: 'in', 2: 'Dis', 3: 'a', 4: 'mod',
        5: 'Fore', 6: 'Ins', 7: 'eli', 8: 'update',
        9: 'sele', 10: 'ope', 11: 'limit', 12: 'texto',
        13: 'num', 14: 'hora'
    };

    // Objeto con las descripciones de cada tema
    // Objeto con las descripciones de cada tema (Módulos 1 al 14)
    const textosPorTema = {
       1: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>1. Introducción a Base de Datos Relacional</h3>
                    <p>Una Base de Datos Relacional organiza la información en tablas que se conectan entre sí. Imagina una hoja de cálculo, pero mucho más potente y segura.</p>

                    <h4>Conceptos fundamentales con ejemplo (Tienda):</h4>
                    <ul>
                        <li><strong>Tabla (Entidad):</strong> Es el contenedor, por ejemplo, la tabla <code>productos</code>.</li>
                        <li><strong>Registro (Tupla):</strong> Es una fila completa, por ejemplo: <code>1 | Laptop | 15000.00 | 10</code>.</li>
                        <li><strong>Campo (Atributo):</strong> Son las columnas que definen la estructura, como <code>nombre</code> o <code>precio</code>.</li>
                        <li><strong>Llave Primaria (PK):</strong> Es un campo como <code>id_producto</code> que asegura que cada artículo sea único e irrepetible.</li>
                    </ul>

                    <h4>¿Qué es un SGBD?</h4>
                    <p>Es el software (como MariaDB) que interpreta tus comandos SQL y gestiona el almacenamiento físico de los datos en el disco duro.</p>
                    
                </div>
            </div>
        `,

        2: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>2. Diseño de Base de Datos</h3>
                    <p>El diseño es la etapa de planeación donde decidimos cómo se llamarán las tablas y qué datos guardarán antes de escribir código.</p>
                    
                    <h4>Ejemplo: Del mundo real a la tabla</h4>
                    <p>Si queremos vender productos en una tienda, pasamos por tres pasos:</p>
                    <ol>
                        <li><strong>Identificar la entidad:</strong> Necesitamos un objeto llamado "Producto".</li>
                        <li><strong>Definir atributos:</strong> ¿Qué necesitamos saber del producto? Su ID, su nombre, cuánto cuesta y cuántos hay en stock.</li>
                        <li><strong>Definir tipos de datos:</strong> Asignamos tipos (INT para números, VARCHAR para texto, DECIMAL para dinero).</li>
                    </ol>

                    <p><strong>Resultado del diseño (Estructura):</strong></p>
                    <table style="width:100%; border-collapse: collapse; margin-top: 10px;" border="1">
                        <tr style="background-color: #f2f2f2;">
                            <th>Campo</th>
                            <th>Tipo de Dato</th>
                            <th>Ejemplo</th>
                        </tr>
                        <tr><td>id_producto</td><td>INT</td><td>1</td></tr>
                        <tr><td>nombre</td><td>VARCHAR(50)</td><td>'Monitor'</td></tr>
                        <tr><td>precio</td><td>DECIMAL(10,2)</td><td>3000.00</td></tr>
                        <tr><td>stock</td><td>INT</td><td>15</td></tr>
                    </table>

                    <p>Al tener este diseño, crear la tabla es sencillo: <code>CREATE TABLE productos (id_producto INT, nombre VARCHAR(50), ...);</code></p>
                    
                </div>
            </div>
        `,
        3: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>Crear BD, Tablas y Tipos de Restricciones (Constraints)</h3>
                    <p>Las restricciones son reglas que se aplican a las columnas de una tabla para limitar el tipo de datos que pueden ingresarse, garantizando la precisión y confiabilidad de la información.</p>
                    <p>A continuación se simula la creación de la base de datos "5tablas" y el uso de diferentes restricciones en cada una:</p>

                    <pre><code class="language-sql">MariaDB [(none)]> create database 5tablas;
Query OK, 1 row affected (0.002 sec)

MariaDB [(none)]> use 5tablas;
Database changed</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6); margin-top: 20px;">Restricción: PRIMARY KEY (Llave Primaria)</h4>
                    <p>Garantiza que cada registro en la tabla tenga un identificador único y que este campo nunca pueda estar vacío.</p>
                    <pre><code class="language-sql">MariaDB [5tablas]> CREATE TABLE alumnos (
    -> id_alumno INT PRIMARY KEY,
    -> nombre VARCHAR(100),
    -> edad INT);
Query OK, 0 rows affected (0.034 sec)

MariaDB [5tablas]> desc alumnos;
+-----------+--------------+------+-----+---------+-------+
| Field     | Type         | Null | Key | Default | Extra |
+-----------+--------------+------+-----+---------+-------+
| id_alumno | int(11)      | NO   | PRI | NULL    |       |
| nombre    | varchar(100) | YES  |     | NULL    |       |
| edad      | int(11)      | YES  |     | NULL    |       |
+-----------+--------------+------+-----+---------+-------+
3 rows in set (0.021 sec)</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6); margin-top: 20px;">Restricción: NOT NULL (No Nulo)</h4>
                    <p>Fuerza a que una columna siempre deba contener un valor, impidiendo que se inserten registros con este campo en blanco (NULL).</p>
                    <pre><code class="language-sql">MariaDB [5tablas]> CREATE TABLE materias (
    -> id_materia INT,
    -> nombre_materia VARCHAR(100) NOT NULL,
    -> creditos INT);
Query OK, 0 rows affected (0.034 sec)

MariaDB [5tablas]> desc materias;
+----------------+--------------+------+-----+---------+-------+
| Field          | Type         | Null | Key | Default | Extra |
+----------------+--------------+------+-----+---------+-------+
| id_materia     | int(11)      | YES  |     | NULL    |       |
| nombre_materia | varchar(100) | NO   |     | NULL    |       |
| creditos       | int(11)      | YES  |     | NULL    |       |
+----------------+--------------+------+-----+---------+-------+
3 rows in set (0.043 sec)</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6); margin-top: 20px;">Restricción: UNIQUE (Único)</h4>
                    <p>Asegura que todos los valores ingresados en una columna sean diferentes entre sí (por ejemplo, para que no existan dos correos electrónicos iguales).</p>
                    <pre><code class="language-sql">MariaDB [5tablas]> CREATE TABLE profesores (
    -> id_profesor INT,
    -> nombre VARCHAR(100),
    -> correo VARCHAR(100) UNIQUE);
Query OK, 0 rows affected (0.055 sec)

MariaDB [5tablas]> desc profesores;
+-------------+--------------+------+-----+---------+-------+
| Field       | Type         | Null | Key | Default | Extra |
+-------------+--------------+------+-----+---------+-------+
| id_profesor | int(11)      | YES  |     | NULL    |       |
| nombre      | varchar(100) | YES  |     | NULL    |       |
| correo      | varchar(100) | YES  | UNI | NULL    |       |
+-------------+--------------+------+-----+---------+-------+
3 rows in set (0.042 sec)</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6); margin-top: 20px;">Restricción: CHECK (Verificación de condición)</h4>
                    <p>Permite establecer una regla matemática o lógica. En este caso, asegura que las calificaciones ingresadas solo puedan estar entre 0 y 10.</p>
                    <pre><code class="language-sql">MariaDB [5tablas]> CREATE TABLE calificaciones (
    -> id_calificacion INT,
    -> calificacion DECIMAL(4,2),
    -> CHECK (calificacion >= 0 AND calificacion <= 10));
Query OK, 0 rows affected (0.032 sec)

MariaDB [5tablas]> desc calificaciones;
+-----------------+--------------+------+-----+---------+-------+
| Field           | Type         | Null | Key | Default | Extra |
+-----------------+--------------+------+-----+---------+-------+
| id_calificacion | int(11)      | YES  |     | NULL    |       |
| calificacion    | decimal(4,2) | YES  |     | NULL    |       |
+-----------------+--------------+------+-----+---------+-------+
2 rows in set (0.051 sec)</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6); margin-top: 20px;">Restricción: DEFAULT y FOREIGN KEY (Valor por Defecto y Llave Foránea)</h4>
                    <p><strong>DEFAULT:</strong> Asigna automáticamente un valor si el usuario no proporciona uno (aquí se usa <code>CURDATE()</code> para guardar la fecha actual).<br>
                    <strong>FOREIGN KEY:</strong> Vincula una columna con la <code>PRIMARY KEY</code> de otra tabla para mantener la integridad referencial (asegura que el alumno inscrito realmente exista).</p>
                    <pre><code class="language-sql">MariaDB [5tablas]> CREATE TABLE inscripciones (
    -> id_inscripcion INT,
    -> id_alumno INT,
    -> fecha_inscripcion DATE DEFAULT (CURDATE()),
    -> FOREIGN KEY (id_alumno) REFERENCES alumnos(id_alumno));
Query OK, 0 rows affected (0.073 sec)

MariaDB [5tablas]> desc inscripciones;
+-------------------+---------+------+-----+-----------+-------+
| Field             | Type    | Null | Key | Default   | Extra |
+-------------------+---------+------+-----+-----------+-------+
| id_inscripcion    | int(11) | YES  |     | NULL      |       |
| id_alumno         | int(11) | YES  | MUL | NULL      |       |
| fecha_inscripcion | date    | YES  |     | curdate() |       |
+-------------------+---------+------+-----+-----------+-------+
3 rows in set (0.052 sec)</code></pre>
                </div>
            </div>
        `,
        4: `
<hr class="separator">

<div class="info-grid">
    <div class="info-card-text">
        <h3>Modificar y Eliminar Tablas</h3>

        <ul class="SGBD-list">

            <li>
                <strong>1. Rename (Renombrar tabla)</strong><br>
                Cambia el nombre de la tabla.

<pre><code>ALTER TABLE empleados
RENAME TO personal;</code></pre>
            </li>

            <li>
                <strong>2. Add Column (Agregar columna)</strong><br>
                Agrega una nueva columna a la tabla.

<pre><code>ALTER TABLE empleados
ADD COLUMN email VARCHAR(100);</code></pre>
            </li>

            <li>
                <strong>3. Drop Column (Eliminar columna)</strong><br>
                Elimina una columna existente.

<pre><code>ALTER TABLE empleados
DROP COLUMN email;</code></pre>
            </li>

            <li>
                <strong>4. Change (Renombrar columna)</strong><br>
                Renombra una columna.

<pre><code>ALTER TABLE empleados
CHANGE nombre_viejo nombre_nuevo VARCHAR(50);</code></pre>
            </li>

            <li>
                <strong>5. Modify (Modificar tipo de dato)</strong><br>
                Cambia el tipo o tamaño de una columna.

<pre><code>ALTER TABLE empleados
MODIFY nombre VARCHAR(100);</code></pre>
            </li>

            <li>
                <strong>6. Add Constraint PK (Primary Key)</strong><br>
                Agrega una clave primaria a una tabla existente.

<pre><code>ALTER TABLE empleados
ADD CONSTRAINT pk_empleado
PRIMARY KEY (id);</code></pre>
            </li>

            <li>
                <strong>7. Add Constraint FK (Foreign Key)</strong><br>
                Relaciona una columna con la clave primaria de otra tabla.

<pre><code>ALTER TABLE empleados
ADD CONSTRAINT fk_departamento
FOREIGN KEY (departamento_id)
REFERENCES departamentos(id);</code></pre>
            </li>

            <li>
                <strong>8. Add Constraint Unique, Default o Check</strong><br>

                <strong>Unique:</strong> Asegura que el valor no se repita.

<pre><code>ALTER TABLE empleados
ADD CONSTRAINT uq_email
UNIQUE (email);</code></pre>

                <strong>Default:</strong> Asigna un valor por defecto.

<pre><code>ALTER TABLE empleados
ALTER COLUMN estado
SET DEFAULT 'Activo';</code></pre>

                <strong>Check:</strong> Valida una condición.

<pre><code>ALTER TABLE empleados
ADD CONSTRAINT chk_salario
CHECK (salario > 0);</code></pre>
            </li>

            <li>
                <strong>9. Truncate (Vaciar tabla)</strong><br>
                Elimina todos los registros, pero conserva la estructura.

<pre><code>TRUNCATE TABLE empleados;</code></pre>
            </li>

            <li>
                <strong>10. Drop Table (Eliminar tabla)</strong><br>
                Elimina la tabla y todos sus datos de forma definitiva.

<pre><code>DROP TABLE empleados;</code></pre>
            </li>

        </ul>
    </div>
</div>
`,
       5: `
<hr class="separator">

<div class="info-grid">
    <div class="info-card-text">
        <h3>Claves Foráneas (Foreign Key) y Normalización</h3>

        <ul class="SGBD-list">

            <li>
                <strong>CASCADE</strong><br>
                Si borras una categoría, se borran automáticamente sus productos.

<pre><code>CREATE TABLE productos_cascade(
    id_producto INT PRIMARY KEY,
    nombre VARCHAR(50),
    id_categoria INT,
    FOREIGN KEY(id_categoria)
    REFERENCES categorias(id_categoria)
    ON DELETE CASCADE
);

INSERT INTO productos_cascade VALUES
(1,'Coca Cola',1),
(2,'Sabritas',2),
(3,'Queso',3);

DELETE FROM categorias
WHERE id_categoria = 1;</code></pre>

                <p><strong>Resultado:</strong> Coca Cola también se elimina.</p>
            </li>

            <li>
                <strong>RESTRICT ON DELETE</strong><br>
                No deja borrar la categoría si tiene productos relacionados.

<pre><code>CREATE TABLE productos_restrict(
    id_producto INT PRIMARY KEY,
    nombre VARCHAR(50),
    id_categoria INT,
    FOREIGN KEY(id_categoria)
    REFERENCES categorias(id_categoria)
    ON DELETE RESTRICT
);

INSERT INTO productos_restrict VALUES
(1,'Doritos',2);

DELETE FROM categorias
WHERE id_categoria = 2;</code></pre>

                <p><strong>Resultado:</strong> ERROR. No se puede borrar porque existe Doritos.</p>
            </li>

            <li>
                <strong>NO ACTION ON UPDATE</strong><br>
                No permite cambiar la llave primaria si hay registros relacionados.

<pre><code>CREATE TABLE productos_noaction(
    id_producto INT PRIMARY KEY,
    nombre VARCHAR(50),
    id_categoria INT,
    FOREIGN KEY(id_categoria)
    REFERENCES categorias(id_categoria)
    ON UPDATE NO ACTION
);

INSERT INTO productos_noaction VALUES
(1,'Leche',3);

UPDATE categorias
SET id_categoria = 30
WHERE id_categoria = 3;</code></pre>

                <p><strong>Resultado:</strong> ERROR. No se puede actualizar porque Leche depende de esa categoría.</p>
            </li>

            <li>
                <strong>SET NULL</strong><br>
                Cuando se elimina la categoría, el campo queda en NULL.

<pre><code>CREATE TABLE productos_setnull(
    id_producto INT PRIMARY KEY,
    nombre VARCHAR(50),
    id_categoria INT NULL,
    FOREIGN KEY(id_categoria)
    REFERENCES categorias(id_categoria)
    ON DELETE SET NULL
);

INSERT INTO productos_setnull VALUES
(1,'Yogurt',3);

DELETE FROM categorias
WHERE id_categoria = 3;

SELECT * FROM productos_setnull;</code></pre>

<pre><code>+------------+---------+-------------+
| id_producto| nombre  | id_categoria|
+------------+---------+-------------+
| 1          | Yogurt  | NULL        |
+------------+---------+-------------+</code></pre>

            </li>

        </ul>
    </div>
</div>
`,
        6: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>6. Insertar Registros</h3>
                    <p>Existen diferentes formas de insertar datos en una tabla dependiendo de nuestras necesidades y de si conocemos el orden exacto de las columnas.</p>
                    
                    <h4 style="color: var(--accent-color, #3b82f6);">1. Inserción estándar (especificando columnas y valores)</h4>
                    <p>Es la forma más segura y recomendada, ya que declaramos explícitamente en qué columnas se insertarán los datos.</p>
                    <pre><code class="language-sql">INSERT INTO productos (id_producto, nombre, precio, stock) 
VALUES (1, 'Laptop', 15000.00, 10);</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">2. Inserción con cambio de orden en las columnas</h4>
                    <p>SQL permite cambiar el orden de inserción siempre y cuando el orden de los valores en <code>VALUES</code> coincida con el orden de las columnas especificadas.</p>
                    <pre><code class="language-sql">INSERT INTO productos (nombre, stock, id_producto, precio) 
VALUES ('Tablet', 7, 11, 4500.00);</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">3. Inserción múltiple (varios registros a la vez)</h4>
                    <p>Permite ahorrar tiempo y mejorar el rendimiento al insertar múltiples filas en una sola sentencia ejecutada por el servidor.</p>
                    <pre><code class="language-sql">INSERT INTO productos (id_producto, nombre, precio, stock) 
VALUES 
(6, 'Bocinas', 1200.00, 20),
(7, 'Webcam', 850.00, 12),
(8, 'Disco Duro', 1800.00, 25);</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">4. Inserción masiva desde un archivo externo (LOAD DATA)</h4>
                    <p>Ideal para importar grandes volúmenes de datos (como un CSV) directamente a la tabla existente.</p>
                    <pre><code class="language-sql">LOAD DATA INFILE 'C:/Users/bauti/Downloads/productos_100_registros.csv'
INTO TABLE productos
FIELDS TERMINATED BY ','
LINES TERMINATED BY '\n'
IGNORE 1 ROWS;</code></pre>

                    <hr>
                    <h4>Comprobación de resultados</h4>
                    <p>Al ejecutar un <code>SELECT * FROM productos;</code>, visualizamos todos los registros insertados:</p>
                    <pre><code class="language-sql">+-------------+------------+----------+-------+
| id_producto | nombre     | precio   | stock |
+-------------+------------+----------+-------+
|           1 | Laptop     | 15000.00 |    10 |
|           6 | Bocinas    |  1200.00 |    20 |
|          11 | Tablet     |  4500.00 |     7 |
... (115 registros totales)
+-------------+------------+----------+-------+</code></pre>
                </div>
            </div>
        `,
        7: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>7. Eliminar Registros</h3>
                    <p>En MySQL, existen varias estrategias para remover datos. Es fundamental usar siempre la cláusula <code>WHERE</code> para evitar borrar toda la tabla por accidente.</p>

                    <h4 style="color: var(--accent-color, #3b82f6);">1. DELETE con condición única (Borrado específico)</h4>
                    <p>Elimina un registro específico utilizando su llave primaria (ID).</p>
                    <pre><code class="language-sql">DELETE FROM productos WHERE id_producto = 1;</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">2. DELETE con operador lógico (Borrado por rango/condición)</h4>
                    <p>Elimina múltiples registros que cumplen una condición lógica (ej. productos con precio menor a 500).</p>
                    <pre><code class="language-sql">DELETE FROM productos WHERE precio < 500;</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">3. DELETE con operador de comparación y texto (LIKE)</h4>
                    <p>Elimina registros que coinciden con un patrón de texto.</p>
                    <pre><code class="language-sql">DELETE FROM productos WHERE nombre LIKE 'Producto%';</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">4. TRUNCATE TABLE (Vaciado total)</h4>
                    <p>Elimina todos los registros de la tabla y reinicia el contador de ID (autoincremento) a 1.</p>
                    <pre><code class="language-sql">TRUNCATE TABLE productos;</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">5. DELETE sin WHERE (Borrado de toda la tabla)</h4>
                    <p>Elimina todas las filas, pero a diferencia de <code>TRUNCATE</code>, mantiene el contador de autoincremento en el número donde se quedó.</p>
                    <pre><code class="language-sql">DELETE FROM productos;</code></pre>

                    <hr>
                    <h4>Resumen visual de ejecución:</h4>
                    
                    <pre><code class="language-sql">MariaDB [tienda]> DELETE FROM productos WHERE id_producto = 1;
Query OK, 1 row affected (0.015 sec)

MariaDB [tienda]> SELECT id_producto, nombre FROM productos LIMIT 3;
+-------------+--------+
| id_producto | nombre |
+-------------+--------+
|           2 | Mouse  |
|           3 | Teclado|
|           4 | Monitor|
+-------------+--------+</code></pre>
                </div>
            </div>
        `,
        8: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>8. Actualizar Registros (UPDATE)</h3>
                    <p>La sentencia <code>UPDATE</code> se utiliza para modificar datos existentes en una tabla. Es fundamental utilizar siempre la cláusula <code>WHERE</code> para especificar qué registro debe ser alterado.</p>

                    <h4 style="color: var(--accent-color, #3b82f6);">1. Actualizar un valor único (por ID)</h4>
                    <p>Modificar el nombre de un producto específico.</p>
                    <pre><code class="language-sql">UPDATE productos SET nombre = 'Laptop Gamer' WHERE id_producto = 1;</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">2. Actualizar múltiples campos a la vez</h4>
                    <p>Cambiar tanto el precio como el stock de un registro.</p>
                    <pre><code class="language-sql">UPDATE productos SET precio = 12500.00, stock = 15 WHERE id_producto = 2;</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">3. Actualizar mediante un cálculo matemático</h4>
                    <p>Aumentar el precio de todos los productos de una categoría específica (ej. un incremento del 10%).</p>
                    <pre><code class="language-sql">UPDATE productos SET precio = precio * 1.10 WHERE categoria = 'Computadoras';</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">4. Actualizar cadenas de texto (concatenación)</h4>
                    <p>Agregar un sufijo o texto adicional a un campo existente.</p>
                    <pre><code class="language-sql">UPDATE productos SET nombre = CONCAT(nombre, ' - OFERTA') WHERE stock < 5;</code></pre>

                    <h4 style="color: var(--accent-color, #3b82f6);">5. Actualizar con condiciones lógicas (AND)</h4>
                    <p>Modificar solo si se cumplen dos condiciones simultáneas.</p>
                    <pre><code class="language-sql">UPDATE productos SET precio = 999.00 WHERE precio > 1000 AND stock = 0;</code></pre>

                    <hr>
                    <blockquote style="border-left: 5px solid #eab308; padding-left: 10px;">
                        <strong>¡Advertencia importante!</strong> Siempre ejecuta primero un <code>SELECT</code> con el mismo <code>WHERE</code> que planeas usar en el <code>UPDATE</code>. Esto te permite verificar qué registros serán afectados antes de aplicar los cambios permanentemente.
                    </blockquote>
                    
                </div>
            </div>
        `,
        9: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>9. Ejemplos de Consultas (SELECT)</h3>
                    <p>Las consultas <code>SELECT</code> permiten extraer información específica de la base de datos. A continuación, presento ejemplos prácticos basados en una tabla de alumnos:</p>
                    
                    <h4 style="color: var(--accent-color, #3b82f6);">1. ¿Quién tiene el promedio más alto?</h4>
                    <p>Usamos <code>ORDER BY ... DESC</code> y <code>LIMIT 1</code> para obtener el top 1[cite: 65].</p>
                    <pre><code class="language-sql">SELECT Nombre, ApellidoPaterno, Promedio
FROM alumno
ORDER BY Promedio DESC
LIMIT 1;</code></pre>
                    <p><strong>Resultado:</strong> Emilio Espinosa (9.9)[cite: 72, 74].</p>

                    <h4 style="color: var(--accent-color, #3b82f6);">2. ¿Cuántos alumnos son de Tecamac?</h4>
                    <p>Usamos la función de agregación <code>COUNT(*)</code> para contar registros[cite: 76, 77].</p>
                    <pre><code class="language-sql">SELECT COUNT(*) AS TotalTecamac
FROM alumno
WHERE Municipio = 'Tecamac';</code></pre>
                    <p><strong>Resultado:</strong> 21 alumnos[cite: 82, 84].</p>

                    <h4 style="color: var(--accent-color, #3b82f6);">3. ¿Qué alumnos le van al Real MadridFC?</h4>
                    <p>Filtramos por una categoría específica usando <code>WHERE</code>[cite: 85, 88].</p>
                    <pre><code class="language-sql">SELECT Nombre, ApellidoPaterno, Equipo
FROM alumno
WHERE Equipo = 'Real MadridFC';</code></pre>
                    <p><strong>Resultado:</strong> Angel Ruiz, Diego Del Rio, Santiago Ramirez y Angel Rai Martinez [cite: 90-99].</p>

                    <h4 style="color: var(--accent-color, #3b82f6);">4. ¿Cuántos alumnos tienen promedio mayor o igual a 9?</h4>
                    <p>Combinamos filtros con operadores de comparación[cite: 105, 108].</p>
                    <pre><code class="language-sql">SELECT COUNT(*) AS AlumnosDestacados
FROM alumno
WHERE Promedio >= 9;</code></pre>
                    <p><strong>Resultado:</strong> 10 alumnos destacados[cite: 111, 113].</p>

                    <h4 style="color: var(--accent-color, #3b82f6);">5. ¿Quién es el alumno más alto?</h4>
                    <p>Al igual que con el promedio, ordenamos por estatura de forma descendente[cite: 114, 117].</p>
                    <pre><code class="language-sql">SELECT Nombre, ApellidoPaterno, Estatura
FROM alumno
ORDER BY Estatura DESC
LIMIT 1;</code></pre>
                    <p><strong>Resultado:</strong> Santiago Ramirez (1.83m)[cite: 121, 123].</p>
                </div>
            </div>
        `,
        10: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>Operadores lógicos y de comparación en MySQL</h3>
                    <p><strong>¿Qué son?</strong> Los operadores en SQL permiten comparar datos, filtrar información y combinar condiciones dentro de una consulta. Generalmente se utilizan con la cláusula <code>WHERE</code>.</p>
                    
                    <hr>
                    
                    <h4>1. Operadores de comparación</h4>
                    <p>Se utilizan para comparar valores.</p>
                    <ul>
                        <li><strong>&gt;</strong> : Mayor que</li>
                        <li><strong>&lt;</strong> : Menor que</li>
                        <li><strong>&gt;=</strong> : Mayor o igual que</li>
                        <li><strong>&lt;=</strong> : Menor o igual que</li>
                        <li><strong>=</strong> : Igual a</li>
                    </ul>
                    
                    <h5>Ejemplos:</h5>
                    <p><strong>Mayor que (&gt;):</strong> Muestra alumnos mayores de 18 años.</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE edad > 18;</code></pre>
                    
                    <p><strong>Menor que (&lt;):</strong> Muestra alumnos menores de 18 años.</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE edad < 18;</code></pre>
                    
                    <p><strong>Mayor o igual que (&gt;=):</strong> Muestra alumnos de 18 años o más.</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE edad >= 18;</code></pre>
                    
                    <p><strong>Menor o igual que (&lt;=):</strong> Muestra alumnos de 18 años o menos.</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE edad <= 18;</code></pre>
                    
                    <p><strong>Igual (=):</strong> Muestra alumnos que tienen exactamente 18 años.</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE edad = 18;</code></pre>

                    <hr>

                    <h4>2. Operadores lógicos</h4>
                    <p>Permiten combinar varias condiciones.</p>
                    <p><strong>AND:</strong> Todas las condiciones deben cumplirse. (Ej. solo alumnos que cumplen ambas condiciones).</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE edad >= 18 AND promedio >= 8;</code></pre>

                    <p><strong>OR:</strong> Al menos una condición debe cumplirse. (Ej. alumnos que cumplen una o ambas condiciones).</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE edad >= 18 OR promedio >= 8;</code></pre>

                    <p><strong>NOT:</strong> Niega una condición. (Ej. alumnos menores de 18 años).</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE NOT edad >= 18;</code></pre>

                    <hr>

                    <h4>3. Operador LIKE</h4>
                    <p>Se utiliza para buscar texto o patrones.</p>
                    <p><strong>Buscar nombres que empiecen con A</strong> (Ejemplo: Ana, Alberto, Andrea):</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE nombre LIKE 'A%';</code></pre>
                    
                    <p><strong>Buscar nombres que terminen con o</strong> (Ejemplo: Pedro, Bruno, Mario):</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE nombre LIKE '%o';</code></pre>

                    <hr>

                    <h4>4. Operador IS NULL</h4>
                    <p>Busca campos vacíos o sin valor. (Ej. Muestra alumnos que no tienen teléfono registrado).</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE telefono IS NULL;</code></pre>

                    <hr>

                    <h4>5. Operador IS NOT NULL</h4>
                    <p>Busca campos que sí tienen información. (Ej. Muestra alumnos que tienen teléfono registrado).</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE telefono IS NOT NULL;</code></pre>

                    <hr>

                    <h4>6. Operador BETWEEN</h4>
                    <p>Busca valores dentro de un rango.</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE edad BETWEEN 15 AND 18;</code></pre>
                    <p><em>Equivale a:</em> <code>SELECT * FROM alumnos WHERE edad >= 15 AND edad <= 18;</code></p>

                    <hr>

                    <h4>7. Operador IN</h4>
                    <p>Permite buscar varios valores a la vez. (Ej. Muestra alumnos cuya edad sea 16, 18 o 20).</p>
                    <pre><code class="language-sql">SELECT * FROM alumnos WHERE edad IN (16,18,20);</code></pre>

                    <hr>

                    <h4>Ejemplo práctico completo</h4>
                    <pre><code class="language-sql">-- Crear tabla
CREATE TABLE alumnos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50),
    edad INT,
    telefono VARCHAR(20),
    promedio DECIMAL(3,1)
);

-- Insertar datos
INSERT INTO alumnos(nombre,edad,telefono,promedio) VALUES
('Juan',18,'5512345678',9.0),
('Ana',16,NULL,8.5),
('Pedro',20,'5587654321',7.0),
('Luis',17,NULL,8.0);</code></pre>

                    <hr>

                    <h4>Conclusión</h4>
                    <ul>
                        <li>Los operadores de comparación (<strong>&gt;, &lt;, &gt;=, &lt;=, =</strong>) permiten comparar valores.</li>
                        <li>Los operadores lógicos (<strong>AND, OR, NOT</strong>) permiten combinar condiciones.</li>
                        <li>Los operadores especiales (<strong>LIKE, IS NULL, IS NOT NULL, BETWEEN, IN</strong>) ayudan a realizar búsquedas más específicas y eficientes en las bases de datos MySQL.</li>
                    </ul>

                    <h4>¿Cuál es la diferencia entre BETWEEN y IN?</h4>
                    <ul>
                        <li><strong>BETWEEN</strong> busca valores dentro de un rango. Ej: <code>WHERE edad BETWEEN 15 AND 18</code> (Busca: 15, 16, 17 y 18).</li>
                        <li><strong>IN</strong> busca valores específicos dentro de una lista. Ej: <code>WHERE edad IN (15,18)</code> (Busca únicamente: 15 y 18).</li>
                    </ul>

                    <hr style="border: 2px solid #ccc; margin: 30px 0;">

                    <h3>Actividad: Relaciona la consulta con su resultado</h3>
                    
                    <h4>Tabla alumnos</h4>
                    <table style="width:100%; border-collapse: collapse; margin-bottom: 20px;" border="1">
                        <tr style="background-color: #f2f2f2;">
                            <th style="padding: 8px;">id</th>
                            <th style="padding: 8px;">nombre</th>
                            <th style="padding: 8px;">edad</th>
                            <th style="padding: 8px;">promedio</th>
                        </tr>
                        <tr><td style="padding: 8px; text-align: center;">1</td><td style="padding: 8px;">Juan</td><td style="padding: 8px; text-align: center;">18</td><td style="padding: 8px; text-align: center;">9.0</td></tr>
                        <tr><td style="padding: 8px; text-align: center;">2</td><td style="padding: 8px;">Ana</td><td style="padding: 8px; text-align: center;">16</td><td style="padding: 8px; text-align: center;">8.5</td></tr>
                        <tr><td style="padding: 8px; text-align: center;">3</td><td style="padding: 8px;">Pedro</td><td style="padding: 8px; text-align: center;">20</td><td style="padding: 8px; text-align: center;">7.0</td></tr>
                        <tr><td style="padding: 8px; text-align: center;">4</td><td style="padding: 8px;">Luis</td><td style="padding: 8px; text-align: center;">17</td><td style="padding: 8px; text-align: center;">8.0</td></tr>
                        <tr><td style="padding: 8px; text-align: center;">5</td><td style="padding: 8px;">Andrea</td><td style="padding: 8px; text-align: center;">19</td><td style="padding: 8px; text-align: center;">9.5</td></tr>
                    </table>

                    <div style="display: flex; justify-content: space-between; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 250px; margin-right: 20px;">
                            <h4>Consultas (1-5)</h4>
                            <p><strong>1)</strong></p>
                            <pre><code class="language-sql">SELECT nombre FROM alumnos WHERE promedio >= 8;</code></pre>
                            <p><strong>2)</strong></p>
                            <pre><code class="language-sql">SELECT nombre FROM alumnos WHERE edad < 18;</code></pre>
                            <p><strong>3)</strong></p>
                            <pre><code class="language-sql">SELECT nombre FROM alumnos WHERE nombre LIKE 'A%';</code></pre>
                            <p><strong>4)</strong></p>
                            <pre><code class="language-sql">SELECT nombre FROM alumnos WHERE edad >= 18;</code></pre>
                            <p><strong>5)</strong></p>
                            <pre><code class="language-sql">SELECT nombre FROM alumnos WHERE edad >= 18 AND promedio > 9;</code></pre>
                        </div>
                        
                        <div style="flex: 1; min-width: 250px;">
                            <h4>Resultados (A-E)</h4>
                            <p><strong>A)</strong></p>
                            <pre><code class="language-text">Juan\nPedro\nAndrea</code></pre>
                            <p><strong>B)</strong></p>
                            <pre><code class="language-text">Ana\nLuis</code></pre>
                            <p><strong>C)</strong></p>
                            <pre><code class="language-text">Andrea</code></pre>
                            <p><strong>D)</strong></p>
                            <pre><code class="language-text">Ana\nAndrea</code></pre>
                            <p><strong>E)</strong></p>
                            <pre><code class="language-text">Juan\nAna\nLuis\nAndrea</code></pre>
                        </div>
                    </div>

                    <h4>Respuestas Correctas</h4>
                    <table style="width:50%; border-collapse: collapse; margin-bottom: 30px;" border="1">
                        <tr style="background-color: #f2f2f2;">
                            <th style="padding: 8px;">Consulta</th>
                            <th style="padding: 8px;">Resultado</th>
                        </tr>
                        <tr><td style="padding: 8px; text-align: center;">1</td><td style="padding: 8px; text-align: center;">E</td></tr>
                        <tr><td style="padding: 8px; text-align: center;">2</td><td style="padding: 8px; text-align: center;">B</td></tr>
                        <tr><td style="padding: 8px; text-align: center;">3</td><td style="padding: 8px; text-align: center;">D</td></tr>
                        <tr><td style="padding: 8px; text-align: center;">4</td><td style="padding: 8px; text-align: center;">A</td></tr>
                        <tr><td style="padding: 8px; text-align: center;">5</td><td style="padding: 8px; text-align: center;">C</td></tr>
                    </table>

                    <hr>
                    
                    <h4>Simulación en Terminal (Comprobación de la Actividad)</h4>
                    <pre><code class="language-sql">MariaDB [(none)]> CREATE DATABASE clase;
Query OK, 1 row affected (0.002 sec)

MariaDB [(none)]> USE clase;
Database changed

MariaDB [clase]> CREATE TABLE alumnos (
    ->     id INT AUTO_INCREMENT PRIMARY KEY,
    ->     nombre VARCHAR(50),
    ->     edad INT,
    ->     promedio DECIMAL(3,1)
    -> );
Query OK, 0 rows affected (0.035 sec)

MariaDB [clase]> INSERT INTO alumnos (nombre, edad, promedio) VALUES
    -> ('Juan', 18, 9.0),
    -> ('Ana', 16, 8.5),
    -> ('Pedro', 20, 7.0),
    -> ('Luis', 17, 8.0),
    -> ('Andrea', 19, 9.5);
Query OK, 5 rows affected (0.012 sec)

MariaDB [clase]> SELECT nombre FROM alumnos WHERE promedio >= 8;
+--------+
| nombre |
+--------+
| Juan   |
| Ana    |
| Luis   |
| Andrea |
+--------+
4 rows in set (0.001 sec)

MariaDB [clase]> SELECT nombre FROM alumnos WHERE edad < 18;
+--------+
| nombre |
+--------+
| Ana    |
| Luis   |
+--------+
2 rows in set (0.001 sec)

MariaDB [clase]> SELECT nombre FROM alumnos WHERE nombre LIKE 'A%';
+--------+
| nombre |
+--------+
| Ana    |
| Andrea |
+--------+
2 rows in set (0.001 sec)

MariaDB [clase]> SELECT nombre FROM alumnos WHERE edad >= 18;
+--------+
| nombre |
+--------+
| Juan   |
| Pedro  |
| Andrea |
+--------+
3 rows in set (0.001 sec)

MariaDB [clase]> SELECT nombre FROM alumnos WHERE edad >= 18 AND promedio > 9;
+--------+
| nombre |
+--------+
| Andrea |
+--------+
1 row in set (0.001 sec)</code></pre>
                </div>
            </div>
        `,
        11: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>Ordenamiento y Limitación de Registros (ORDER BY, LIMIT y OFFSET)</h3>
                    <p>A continuación se muestra la secuencia paso a paso de los comandos ejecutados en la base de datos "aurrera", detallando la creación de la tabla de productos, la inserción del inventario y las consultas de ordenación y paginación:</p>
                    
                    <pre><code class="language-sql">MariaDB [(none)]> CREATE DATABASE aurrera;
Query OK, 1 row affected (0.003 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [(none)]> USE aurrera;
Database changed</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> CREATE TABLE productos (
    ->     id INT AUTO_INCREMENT PRIMARY KEY,
    ->     nombre VARCHAR(50),
    ->     categoria VARCHAR(30),
    ->     precio DECIMAL(10,2),
    ->     stock INT
    -> );
Query OK, 0 rows affected (0.032 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> desc productos;
+-----------+---------------+------+-----+---------+----------------+
| Field     | Type          | Null | Key | Default | Extra          |
+-----------+---------------+------+-----+---------+----------------+
| id        | int(11)       | NO   | PRI | NULL    | auto_increment |
| nombre    | varchar(50)   | YES  |     | NULL    |                |
| categoria | varchar(30)   | YES  |     | NULL    |                |
| precio    | decimal(10,2) | YES  |     | NULL    |                |
| stock     | int(11)       | YES  |     | NULL    |                |
+-----------+---------------+------+-----+---------+----------------+
5 rows in set (0.029 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> INSERT INTO productos (nombre, categoria, precio, stock) VALUES
    -> ('Arroz 1Kg', 'Abarrotes', 28.50, 50),
    -> ('Leche Entera', 'Lacteos', 25.00, 40),
    -> ('Jabon Zote', 'Limpieza', 32.00, 25),
    -> ('Refresco Cola 2L', 'Bebidas', 38.00, 60),
    -> ('Pan Blanco', 'Panaderia', 42.00, 15),
    -> ('Aceite Vegetal', 'Abarrotes', 55.00, 20),
    -> ('Yogurt Fresa', 'Lacteos', 18.00, 35),
    -> ('Detergente 1Kg', 'Limpieza', 75.00, 12),
    -> ('Agua 1.5L', 'Bebidas', 14.00, 80),
    -> ('Galletas Chocolate', 'Snacks', 22.00, 45);
Query OK, 10 rows affected (0.024 sec)
Records: 10  Duplicates: 0  Warnings: 0</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> select * from productos;
+----+--------------------+-----------+--------+-------+
| id | nombre             | categoria | precio | stock |
+----+--------------------+-----------+--------+-------+
|  1 | Arroz 1Kg          | Abarrotes |  28.50 |    50 |
|  2 | Leche Entera       | Lacteos   |  25.00 |    40 |
|  3 | Jabon Zote         | Limpieza  |  32.00 |    25 |
|  4 | Refresco Cola 2L   | Bebidas   |  38.00 |    60 |
|  5 | Pan Blanco         | Panaderia |  42.00 |    15 |
|  6 | Aceite Vegetal     | Abarrotes |  55.00 |    20 |
|  7 | Yogurt Fresa       | Lacteos   |  18.00 |    35 |
|  8 | Detergente 1Kg     | Limpieza  |  75.00 |    12 |
|  9 | Agua 1.5L          | Bebidas   |  14.00 |    80 |
| 10 | Galletas Chocolate | Snacks    |  22.00 |    45 |
+----+--------------------+-----------+--------+-------+
10 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> SELECT * FROM productos
    -> ORDER BY precio ASC;
+----+--------------------+-----------+--------+-------+
| id | nombre             | categoria | precio | stock |
+----+--------------------+-----------+--------+-------+
|  9 | Agua 1.5L          | Bebidas   |  14.00 |    80 |
|  7 | Yogurt Fresa       | Lacteos   |  18.00 |    35 |
| 10 | Galletas Chocolate | Snacks    |  22.00 |    45 |
|  2 | Leche Entera       | Lacteos   |  25.00 |    40 |
|  1 | Arroz 1Kg          | Abarrotes |  28.50 |    50 |
|  3 | Jabon Zote         | Limpieza  |  32.00 |    25 |
|  4 | Refresco Cola 2L   | Bebidas   |  38.00 |    60 |
|  5 | Pan Blanco         | Panaderia |  42.00 |    15 |
|  6 | Aceite Vegetal     | Abarrotes |  55.00 |    20 |
|  8 | Detergente 1Kg     | Limpieza  |  75.00 |    12 |
+----+--------------------+-----------+--------+-------+
10 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> SELECT * FROM productos
    -> ORDER BY categoria ASC, stock DESC;
+----+--------------------+-----------+--------+-------+
| id | nombre             | categoria | precio | stock |
+----+--------------------+-----------+--------+-------+
|  1 | Arroz 1Kg          | Abarrotes |  28.50 |    50 |
|  6 | Aceite Vegetal     | Abarrotes |  55.00 |    20 |
|  9 | Agua 1.5L          | Bebidas   |  14.00 |    80 |
|  4 | Refresco Cola 2L   | Bebidas   |  38.00 |    60 |
|  2 | Leche Entera       | Lacteos   |  25.00 |    40 |
|  7 | Yogurt Fresa       | Lacteos   |  18.00 |    35 |
|  3 | Jabon Zote         | Limpieza  |  32.00 |    25 |
|  8 | Detergente 1Kg     | Limpieza  |  75.00 |    12 |
|  5 | Pan Blanco         | Panaderia |  42.00 |    15 |
| 10 | Galletas Chocolate | Snacks    |  22.00 |    45 |
+----+--------------------+-----------+--------+-------+
10 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> SELECT * FROM productos
    -> ORDER BY precio DESC
    -> LIMIT 3;
+----+----------------+-----------+--------+-------+
| id | nombre         | categoria | precio | stock |
+----+----------------+-----------+--------+-------+
|  8 | Detergente 1Kg | Limpieza  |  75.00 |    12 |
|  6 | Aceite Vegetal | Abarrotes |  55.00 |    20 |
|  5 | Pan Blanco     | Panaderia |  42.00 |    15 |
+----+----------------+-----------+--------+-------+
3 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> SELECT * FROM productos
    -> ORDER BY precio DESC
    -> LIMIT 3 OFFSET 3;
+----+------------------+-----------+--------+-------+
| id | nombre           | categoria | precio | stock |
+----+------------------+-----------+--------+-------+
|  4 | Refresco Cola 2L | Bebidas   |  38.00 |    60 |
|  3 | Jabon Zote       | Limpieza  |  32.00 |    25 |
|  1 | Arroz 1Kg        | Abarrotes |  28.50 |    50 |
+----+------------------+-----------+--------+-------+
3 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> SELECT * FROM productos
    -> WHERE id > 3
    -> ORDER BY id ASC
    -> LIMIT 3;
+----+------------------+-----------+--------+-------+
| id | nombre           | categoria | precio | stock |
+----+------------------+-----------+--------+-------+
|  4 | Refresco Cola 2L | Bebidas   |  38.00 |    60 |
|  5 | Pan Blanco       | Panaderia |  42.00 |    15 |
|  6 | Aceite Vegetal   | Abarrotes |  55.00 |    20 |
+----+------------------+-----------+--------+-------+
3 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> SELECT * FROM productos
    -> ORDER BY stock DESC;
+----+--------------------+-----------+--------+-------+
| id | nombre             | categoria | precio | stock |
+----+--------------------+-----------+--------+-------+
|  9 | Agua 1.5L          | Bebidas   |  14.00 |    80 |
|  4 | Refresco Cola 2L   | Bebidas   |  38.00 |    60 |
|  1 | Arroz 1Kg          | Abarrotes |  28.50 |    50 |
| 10 | Galletas Chocolate | Snacks    |  22.00 |    45 |
|  2 | Leche Entera       | Lacteos   |  25.00 |    40 |
|  7 | Yogurt Fresa       | Lacteos   |  18.00 |    35 |
|  3 | Jabon Zote         | Limpieza  |  32.00 |    25 |
|  6 | Aceite Vegetal     | Abarrotes |  55.00 |    20 |
|  5 | Pan Blanco         | Panaderia |  42.00 |    15 |
|  8 | Detergente 1Kg     | Limpieza  |  75.00 |    12 |
+----+--------------------+-----------+--------+-------+
10 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [aurrera]> SELECT * FROM productos
    -> ORDER BY precio DESC
    -> LIMIT 6;
+----+------------------+-----------+--------+-------+
| id | nombre           | categoria | precio | stock |
+----+------------------+-----------+--------+-------+
|  8 | Detergente 1Kg   | Limpieza  |  75.00 |    12 |
|  6 | Aceite Vegetal   | Abarrotes |  55.00 |    20 |
|  5 | Pan Blanco       | Panaderia |  42.00 |    15 |
|  4 | Refresco Cola 2L | Bebidas   |  38.00 |    60 |
|  3 | Jabon Zote       | Limpieza  |  32.00 |    25 |
|  1 | Arroz 1Kg        | Abarrotes |  28.50 |    50 |
+----+------------------+-----------+--------+-------+
6 rows in set (0.001 sec)</code></pre>
                </div>
            </div>
        `,
        12: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>Manipulación de Cadenas y Funciones de Texto</h3>
                    <p>A continuación se presenta el paso a paso de los comandos ejecutados en la base de datos "regina", mostrando de forma individual cada consulta de texto y su respectivo resultado en la terminal:</p>
                    
                    <pre><code class="language-sql">MariaDB [(none)]> use regina;
Database changed</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> DROP TABLE IF EXISTS alumno;
Query OK, 0 rows affected (0.015 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> CREATE TABLE alumno (
    ->     id INT PRIMARY KEY AUTO_INCREMENT,
    ->     nombre VARCHAR(50),
    ->     apellido VARCHAR(50),
    ->     email VARCHAR(80),
    ->     ciudad VARCHAR(50)
    -> );
Query OK, 0 rows affected (0.035 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> INSERT INTO alumno VALUES 
(1, 'Ana', 'García', 'ana.garcia@gmail.com', 'Madrid'),
(2, 'Carlos', 'López', 'carlos.lopez@hotmail.com', 'Barcelona'),
(3, 'Marta', 'Rodríguez', 'martarodriguez@gmail.com', 'Valencia'),
(4, 'Javier', 'Martínez', 'javi.martinez@gmail.com', 'Sevilla'),
(5, 'Lucía', 'Fernández', 'lucia.fernandez@yahoo.com', 'Zaragoza'),
(6, 'David', 'Gómez', 'david.gomez@outlook.com', 'Málaga'),
(7, 'Laura', 'Sánchez', 'laura.sanchez@gmail.com', 'Murcia'),
(8, 'Pablo', 'Ruiz', 'pablo.ruiz@hotmail.com', 'Palma'),
(9, 'Sofía', 'Jiménez', 'sofia.jimenez@gmail.com', 'Bilbao'),
(10, 'Alejandro', 'Moreno', 'alejandro.moreno@yahoo.com', 'Alicante'),
(11, 'Paola', 'Díaz', 'paola.diaz@gmail.com', 'Córdoba'),
(12, 'Maite', 'Álvarez', 'maite.alvarez@outlook.com', 'Valladolid'),
(13, 'Andrés', 'Romero', 'andres.romero@gmail.com', 'Vigo'),
(14, 'Clara', 'Navarro', 'clara.navarro@hotmail.com', 'Gijón'),
(15, 'Raúl', 'Torres', 'raul.torres@gmail.com', 'Granada');
Query OK, 15 rows affected (0.018 sec)
Records: 15  Duplicates: 0  Warnings: 0</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> SELECT UPPER(nombre) as NOMBRE_MAYUSCULAS from alumno;
+-------------------+
| NOMBRE_MAYUSCULAS |
+-------------------+
| ANA               |
| CARLOS            |
| MARTA             |
| JAVIER            |
| LUCÍA             |
| DAVID             |
| LAURA             |
| PABLO             |
| SOFÍA             |
| ALEJANDRO         |
| PAOLA             |
| MAITE             |
| ANDRÉS            |
| CLARA             |
| RAÚL              |
+-------------------+
15 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> SELECT LOWER(ciudad) from alumno;
+---------------+
| LOWER(ciudad) |
+---------------+
| madrid        |
| barcelona     |
| valencia      |
| sevilla       |
| zaragoza      |
| málaga        |
| murcia        |
| palma         |
| bilbao        |
| alicante      |
| córdoba       |
| valladolid    |
| vigo          |
| gijón         |
| granada       |
+---------------+
15 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> select * from alumno;
+----+-----------+-----------+----------------------------+------------+
| id | nombre    | apellido  | email                      | ciudad     |
+----+-----------+-----------+----------------------------+------------+
|  1 | Ana       | García    | ana.garcia@gmail.com       | Madrid     |
|  2 | Carlos    | López     | carlos.lopez@hotmail.com   | Barcelona  |
|  3 | Marta     | Rodríguez | martarodriguez@gmail.com   | Valencia   |
|  4 | Javier    | Martínez  | javi.martinez@gmail.com    | Sevilla    |
|  5 | Lucía     | Fernández | lucia.fernandez@yahoo.com  | Zaragoza   |
|  6 | David     | Gómez     | david.gomez@outlook.com    | Málaga     |
|  7 | Laura     | Sánchez   | laura.sanchez@gmail.com    | Murcia     |
|  8 | Pablo     | Ruiz      | pablo.ruiz@hotmail.com     | Palma      |
|  9 | Sofía     | Jiménez   | sofia.jimenez@gmail.com    | Bilbao     |
| 10 | Alejandro | Moreno    | alejandro.moreno@yahoo.com | Alicante   |
| 11 | Paola     | Díaz      | paola.diaz@gmail.com       | Córdoba    |
| 12 | Maite     | Álvarez   | maite.alvarez@outlook.com  | Valladolid |
| 13 | Andrés    | Romero    | andres.romero@gmail.com    | Vigo       |
| 14 | Clara     | Navarro   | clara.navarro@hotmail.com  | Gijón      |
| 15 | Raúl      | Torres    | raul.torres@gmail.com      | Granada    |
+----+-----------+-----------+----------------------------+------------+
15 rows in set (0.000 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> SELECT TRIM(nombre) as nombre_sin_espacio from alumno;
+--------------------+
| nombre_sin_espacio |
+--------------------+
| Ana                |
| Carlos             |
| Marta              |
| Javier             |
| Lucía              |
| David              |
| Laura              |
| Pablo              |
| Sofía              |
| Alejandro          |
| Paola              |
| Maite              |
| Andrés             |
| Clara              |
| Raúl               |
+--------------------+
15 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> SELECT SUBSTRING(nombre,1,2) as Subcadena from alumno;
+-----------+
| Subcadena |
+-----------+
| An        |
| Ca        |
| Ma        |
| Ja        |
| Lu        |
| Da        |
| La        |
| Pa        |
| So        |
| Al        |
| Pa        |
| Ma        |
| An        |
| Cl        |
| Ra        |
+-----------+
15 rows in set (0.000 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> SELECT email,INSTR(email,'@') as posicion_arroba from alumno;
+----------------------------+-----------------+
| email                      | posicion_arroba |
+----------------------------+-----------------+
| ana.garcia@gmail.com       |              11 |
| carlos.lopez@hotmail.com   |              13 |
| martarodriguez@gmail.com   |              15 |
| javi.martinez@gmail.com    |              14 |
| lucia.fernandez@yahoo.com  |              16 |
| david.gomez@outlook.com    |              12 |
| laura.sanchez@gmail.com    |              14 |
| pablo.ruiz@hotmail.com     |              11 |
| sofia.jimenez@gmail.com    |              14 |
| alejandro.moreno@yahoo.com |              17 |
| paola.diaz@gmail.com       |              11 |
| maite.alvarez@outlook.com  |              14 |
| andres.romero@gmail.com    |              14 |
| clara.navarro@hotmail.com  |              14 |
| raul.torres@gmail.com      |              12 |
+----------------------------+-----------------+
15 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> SELECT CONCAT(nombre," ",apellido) as Nombre_completo from alumno;
+-------------------+
| Nombre_completo   |
+-------------------+
| Ana García        |
| Carlos López      |
| Marta Rodríguez   |
| Javier Martínez   |
| Lucía Fernández   |
| David Gómez       |
| Laura Sánchez     |
| Pablo Ruiz        |
| Sofía Jiménez     |
| Alejandro Moreno  |
| Paola Díaz        |
| Maite Álvarez     |
| Andrés Romero     |
| Clara Navarro     |
| Raúl Torres       |
+-------------------+
15 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> SELECT replace((SELECT replace("hola",'o','ofo')  as IdiomaF),'a','afa')  as IdiomaF;
+-----------+
| IdiomaF   |
+-----------+
| hofolafa  |
+-----------+
1 row in set (0.000 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> select reverse("anita lava la tina");
+-------------------------------+
| reverse("anita lava la tina") |
+-------------------------------+
| anit al aval atina            |
+-------------------------------+
1 row in set (0.000 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> select nombre,length(nombre) as LONGITUD from alumno;
+-----------+----------+
| nombre    | LONGITUD |
+-----------+----------+
| Ana       |        3 |
| Carlos    |        6 |
| Marta     |        5 |
| Javier    |        6 |
| Lucía     |        6 |
| David     |        5 |
| Laura     |        5 |
| Pablo     |        5 |
| Sofía     |        6 |
| Alejandro |        9 |
| Paola     |        5 |
| Maite     |        5 |
| Andrés    |        7 |
| Clara     |        5 |
| Raúl      |        5 |
+-----------+----------+
15 rows in set (0.001 sec)</code></pre>

                    <pre><code class="language-sql">MariaDB [regina]> select nombre from alumno where nombre like "_a%";
+-----------+
| nombre    |
+-----------+
| Carlos    |
| Marta     |
| Javier    |
| Laura     |
| Alejandro |
| Paola     |
| Maite     |
| Clara     |
+-----------+
8 rows in set (0.001 sec)</code></pre>
                </div>
            </div>
        `,
        13: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>Funciones Numéricas y de Agregación (Consola Completa)</h3>
                    <p>A continuación se muestra la secuencia exacta de comandos y salidas ejecutadas en la terminal de MariaDB para el análisis numérico del inventario:</p>
                    
                    <pre><code class="language-sql">MariaDB [oxxito]> CREATE TABLE productos (
    ->     id INT PRIMARY KEY,
    ->     nombre_producto VARCHAR(100) NOT NULL,
    ->     precio_compra DECIMAL(10,2) NOT NULL,
    ->     precio_publico DECIMAL(10,2) NOT NULL,
    ->     stock INT NOT NULL
    -> );
Query OK, 0 rows affected (0.033 sec)

MariaDB [oxxito]> desc productos;
+-----------------+---------------+------+-----+---------+-------+
| Field           | Type          | Null | Key | Default | Extra |
+-----------------+---------------+------+-----+---------+-------+
| id              | int(11)       | NO   | PRI | NULL    |       |
| nombre_producto | varchar(100)  | NO   |     | NULL    |       |
| precio_compra   | decimal(10,2) | NO   |     | NULL    |       |
| precio_publico  | decimal(10,2) | NO   |     | NULL    |       |
| stock           | int(11)       | NO   |     | NULL    |       |
+-----------------+---------------+------+-----+---------+-------+
5 rows in set (0.029 sec)

MariaDB [oxxito]> INSERT INTO productos VALUES
    -> (1,'Laptop HP',8500.00,10500.00,15),
    -> (2,'Mouse Logitech',120.00,180.00,50),
    -> (3,'Teclado Gamer',350.00,550.00,30),
    -> (4,'Monitor Samsung',2200.00,2900.00,12),
    -> (5,'Impresora Epson',1800.00,2500.00,10),
    -> (6,'Memoria USB 32GB',90.00,150.00,80),
    -> (7,'Disco Duro 1TB',750.00,990.00,25),
    -> (8,'SSD 512GB',850.00,1200.00,20),
    -> (9,'Audifonos Sony',400.00,650.00,35),
    -> (10,'Webcam HD',300.00,450.00,18),
    -> (11,'Tablet Lenovo',2500.00,3200.00,14),
    -> (12,'Smartphone Xiaomi',3500.00,4500.00,22),
    -> (13,'Cargador USB-C',120.00,190.00,60),
    -> (14,'Cable HDMI',80.00,140.00,70),
    -> (15,'Bocina Bluetooth',500.00,750.00,28),
    -> (16,'Router TP-Link',650.00,950.00,16),
    -> (17,'Camara Canon',4500.00,5800.00,8),
    -> (18,'Microfono USB',420.00,650.00,24),
    -> (19,'Control Xbox',950.00,1300.00,19),
    -> (20,'Control PS5',1100.00,1450.00,17),
    -> (21,'Ventilador USB',100.00,170.00,45),
    -> (22,'Power Bank 10000',280.00,450.00,33),
    -> (23,'Smartwatch Huawei',1200.00,1700.00,21),
    -> (24,'Proyector LED',2500.00,3400.00,9),
    -> (25,'Memoria RAM 8GB',550.00,800.00,27),
    -> (26,'Memoria RAM 16GB',900.00,1300.00,23),
    -> (27,'Procesador Ryzen 5',2800.00,3600.00,11),
    -> (28,'Tarjeta Grafica GTX',5200.00,6500.00,7),
    -> (29,'Fuente Poder 600W',650.00,900.00,15),
    -> (30,'Gabinete Gamer',1200.00,1650.00,13),
    -> (31,'Silla Gamer',1800.00,2500.00,10),
    -> (32,'Escritorio Gamer',2200.00,3000.00,6),
    -> (33,'Lampara LED',90.00,160.00,55),
    -> (34,'Calculadora Casio',150.00,250.00,40),
    -> (35,'Mochila Laptop',300.00,500.00,29),
    -> (36,'Multicontacto',130.00,220.00,38),
    -> (37,'Adaptador USB',70.00,120.00,65),
    -> (38,'Lector SD',95.00,150.00,42),
    -> (39,'Drone Mini',1800.00,2500.00,8),
    -> (40,'Camara Web Pro',700.00,1000.00,14),
    -> (41,'Monitor LG 24',2400.00,3200.00,12),
    -> (42,'Teclado Mecanico',650.00,950.00,20),
    -> (43,'Mouse Inalambrico',180.00,290.00,48),
    -> (44,'Disco Externo 2TB',1400.00,1850.00,16),
    -> (45,'Laptop Dell',9200.00,11500.00,9),
    -> (46,'Laptop Lenovo',7800.00,9800.00,11),
    -> (47,'Smart TV 43',5200.00,6800.00,7),
    -> (48,'Smart TV 55',7500.00,9500.00,5),
    -> (49,'Repetidor WiFi',280.00,420.00,31),
    -> (50,'Mini Bocina',150.00,250.00,44);
Query OK, 50 rows affected (0.024 sec)
Records: 50  Duplicates: 0  Warnings: 0

MariaDB [oxxito]> select * from productos;
+----+---------------------+---------------+----------------+-------+
| id | nombre_producto     | precio_compra | precio_publico | stock |
+----+---------------------+---------------+----------------+-------+
|  1 | Laptop HP           |       8500.00 |       10500.00 |    15 |
|  2 | Mouse Logitech      |        120.00 |         180.00 |    50 |
|  3 | Teclado Gamer       |        350.00 |         550.00 |    30 |
|  4 | Monitor Samsung     |       2200.00 |        2900.00 |    12 |
|  5 | Impresora Epson     |       1800.00 |        2500.00 |    10 |
|  6 | Memoria USB 32GB    |         90.00 |         150.00 |    80 |
|  7 | Disco Duro 1TB      |        750.00 |         990.00 |    25 |
|  8 | SSD 512GB           |        850.00 |        1200.00 |    20 |
|  9 | Audifonos Sony      |        400.00 |         650.00 |    35 |
| 10 | Webcam HD           |        300.00 |         450.00 |    18 |
| 11 | Tablet Lenovo       |       2500.00 |        3200.00 |    14 |
| 12 | Smartphone Xiaomi   |       3500.00 |        4500.00 |    22 |
| 13 | Cargador USB-C      |        120.00 |         190.00 |    60 |
| 14 | Cable HDMI          |         80.00 |         140.00 |    70 |
| 15 | Bocina Bluetooth    |        500.00 |         750.00 |    28 |
| 16 | Router TP-Link      |        650.00 |         950.00 |    16 |
| 17 | Camara Canon        |       4500.00 |        5800.00 |     8 |
| 18 | Microfono USB       |        420.00 |         650.00 |    24 |
| 19 | Control Xbox        |        950.00 |        1300.00 |    19 |
| 20 | Control PS5         |       1100.00 |        1450.00 |    17 |
| 21 | Ventilador USB      |        100.00 |         170.00 |    45 |
| 22 | Power Bank 10000    |        280.00 |         450.00 |    33 |
| 23 | Smartwatch Huawei   |       1200.00 |        1700.00 |    21 |
| 24 | Proyector LED       |       2500.00 |        3400.00 |     9 |
| 25 | Memoria RAM 8GB     |        550.00 |         800.00 |    27 |
| 26 | Memoria RAM 16GB    |        900.00 |        1300.00 |    23 |
| 27 | Procesador Ryzen 5  |       2800.00 |        3600.00 |    11 |
| 28 | Tarjeta Grafica GTX |       5200.00 |        6500.00 |     7 |
| 29 | Fuente Poder 600W   |        650.00 |         900.00 |    15 |
| 30 | Gabinete Gamer      |       1200.00 |        1650.00 |    13 |
| 31 | Silla Gamer         |       1800.00 |        2500.00 |    10 |
| 32 | Escritorio Gamer    |       2200.00 |        3000.00 |     6 |
| 33 | Lampara LED         |         90.00 |         160.00 |    55 |
| 34 | Calculadora Casio   |        150.00 |         250.00 |    40 |
| 35 | Mochila Laptop      |        300.00 |         500.00 |    29 |
| 36 | Multicontacto       |        130.00 |         220.00 |    38 |
| 37 | Adaptador USB       |         70.00 |         120.00 |    65 |
| 38 | Lector SD           |         95.00 |         150.00 |    42 |
| 39 | Drone Mini          |       1800.00 |        2500.00 |     8 |
| 40 | Camara Web Pro      |        700.00 |        1000.00 |    14 |
| 41 | Monitor LG 24       |       2400.00 |        3200.00 |    12 |
| 42 | Teclado Mecanico    |        650.00 |         950.00 |    20 |
| 43 | Mouse Inalambrico   |        180.00 |         290.00 |    48 |
| 44 | Disco Externo 2TB   |       1400.00 |        1850.00 |    16 |
| 45 | Laptop Dell         |       9200.00 |        11500.00 |     9 |
| 46 | Laptop Lenovo       |       7800.00 |        9800.00 |    11 |
| 47 | Smart TV 43         |       5200.00 |        6800.00 |     7 |
| 48 | Smart TV 55         |       7500.00 |        9500.00 |     5 |
| 49 | Repetidor WiFi      |        280.00 |         420.00 |    31 |
| 50 | Mini Bocina         |       150.00 |         250.00 |    44 |
+----+---------------------+---------------+----------------+-------+
50 rows in set (0.001 sec)

MariaDB [oxxito]> SELECT SUM(precio_publico) AS suma_precios
    -> FROM productos;
+--------------+
| suma_precios |
+--------------+
|    114430.00 |
+--------------+
1 row in set (0.001 sec)

MariaDB [oxxito]> SELECT AVG(precio_publico) AS promedio_precios
    -> FROM productos;
+------------------+
| promedio_precios |
+------------------+
|      2288.600000 |
+------------------+
1 row in set (0.001 sec)

MariaDB [oxxito]> SELECT COUNT(*) AS total_productos
    -> FROM productos;
+-----------------+
| total_productos |
+-----------------+
|              50 |
+-----------------+
1 row in set (0.001 sec)

MariaDB [oxxito]> SELECT MAX(precio_publico) AS precio_maximo
    -> FROM productos;
+---------------+
| precio_maximo |
+---------------+
|      11500.00 |
+---------------+
1 row in set (0.001 sec)

MariaDB [oxxito]> SELECT MIN(precio_publico) AS precio_minimo
    -> FROM productos;
+---------------+
| precio_minimo |
+---------------+
|        120.00 |
+---------------+
1 row in set (0.001 sec)

MariaDB [oxxito]> SELECT id, nombre_producto, ABS(precio_publico) AS valor_absoluto
    -> FROM productos;
+----+---------------------+----------------+
| id | nombre_producto     | valor_absoluto |
+----+---------------------+----------------+
|  1 | Laptop HP           |       10500.00 |
|  2 | Mouse Logitech      |         180.00 |
|  3 | Teclado Gamer       |         550.00 |
|  4 | Monitor Samsung     |        2900.00 |
|  5 | Impresora Epson     |        2500.00 |
|  6 | Memoria USB 32GB    |         150.00 |
|  7 | Disco Duro 1TB      |         990.00 |
|  8 | SSD 512GB           |        1200.00 |
|  9 | Audifonos Sony      |         650.00 |
| 10 | Webcam HD           |         450.00 |
| 11 | Tablet Lenovo       |        3200.00 |
| 12 | Smartphone Xiaomi   |        4500.00 |
| 13 | Cargador USB-C      |         190.00 |
| 14 | Cable HDMI          |         140.00 |
| 15 | Bocina Bluetooth    |         750.00 |
| 16 | Router TP-Link      |         950.00 |
| 17 | Camara Canon        |        5800.00 |
| 18 | Microfono USB       |         650.00 |
| 19 | Control Xbox        |        1300.00 |
| 20 | Control PS5         |        1450.00 |
| 21 | Ventilador USB      |         170.00 |
| 22 | Power Bank 10000    |         450.00 |
| 23 | Smartwatch Huawei   |        1700.00 |
| 24 | Proyector LED       |        3400.00 |
| 25 | Memoria RAM 8GB     |         800.00 |
| 26 | Memoria RAM 16GB    |        1300.00 |
| 27 | Procesador Ryzen 5  |        3600.00 |
| 28 | Tarjeta Grafica GTX |        6500.00 |
| 29 | Fuente Poder 600W   |         900.00 |
| 30 | Gabinete Gamer      |        1650.00 |
| 31 | Silla Gamer         |        2500.00 |
| 32 | Escritorio Gamer    |        3000.00 |
| 33 | Lampara LED         |         160.00 |
| 34 | Calculadora Casio   |         250.00 |
| 35 | Mochila Laptop      |         500.00 |
| 36 | Multicontacto       |         220.00 |
| 37 | Adaptador USB       |         120.00 |
| 38 | Lector SD           |         150.00 |
| 39 | Drone Mini          |        2500.00 |
| 40 | Camara Web Pro      |        1000.00 |
| 41 | Monitor LG 24       |        3200.00 |
| 42 | Teclado Mecanico    |         950.00 |
| 43 | Mouse Inalambrico   |         290.00 |
| 44 | Disco Externo 2TB   |        1850.00 |
| 45 | Laptop Dell         |       11500.00 |
| 46 | Laptop Lenovo       |        9800.00 |
| 47 | Smart TV 43         |        6800.00 |
| 48 | Smart TV 55         |        9500.00 |
| 49 | Repetidor WiFi      |         420.00 |
| 50 | Mini Bocina         |         250.00 |
+----+---------------------+----------------+
50 rows in set (0.001 sec)

MariaDB [oxxito]> SELECT id, nombre_producto, ROUND(precio_publico, 2) AS redondeado
    -> FROM productos;
+----+---------------------+------------+
| id | nombre_producto     | redondeado |
+----+---------------------+------------+
|  1 | Laptop HP           |   10500.00 |
|  2 | Mouse Logitech      |     180.00 |
|  3 | Teclado Gamer       |     550.00 |
|  4 | Monitor Samsung     |    2900.00 |
|  5 | Impresora Epson     |    2500.00 |
|  6 | Memoria USB 32GB    |     150.00 |
|  7 | Disco Duro 1TB      |     990.00 |
|  8 | SSD 512GB           |    1200.00 |
|  9 | Audifonos Sony      |     650.00 |
| 10 | Webcam HD           |     450.00 |
| 11 | Tablet Lenovo       |    3200.00 |
| 12 | Smartphone Xiaomi   |    4500.00 |
| 13 | Cargador USB-C      |     190.00 |
| 14 | Cable HDMI          |     140.00 |
| 15 | Bocina Bluetooth    |     750.00 |
| 16 | Router TP-Link      |     950.00 |
| 17 | Camara Canon        |    5800.00 |
| 18 | Microfono USB       |     650.00 |
| 19 | Control Xbox        |    1300.00 |
| 20 | Control PS5         |    1450.00 |
| 21 | Ventilador USB      |     170.00 |
| 22 | Power Bank 10000    |     450.00 |
| 23 | Smartwatch Huawei   |    1700.00 |
| 24 | Proyector LED       |    3400.00 |
| 25 | Memoria RAM 8GB     |     800.00 |
| 26 | Memoria RAM 16GB    |    1300.00 |
| 27 | Procesador Ryzen 5  |    3600.00 |
| 28 | Tarjeta Grafica GTX |    6500.00 |
| 29 | Fuente Poder 600W   |     900.00 |
| 30 | Gabinete Gamer      |    1650.00 |
| 31 | Silla Gamer         |    2500.00 |
| 32 | Escritorio Gamer    |    3000.00 |
| 33 | Lampara LED         |     160.00 |
| 34 | Calculadora Casio   |     250.00 |
| 35 | Mochila Laptop      |     500.00 |
| 36 | Multicontacto       |     220.00 |
| 37 | Adaptador USB       |     120.00 |
| 38 | Lector SD           |     150.00 |
| 39 | Drone Mini          |    2500.00 |
| 40 | Camara Web Pro      |    1000.00 |
| 41 | Monitor LG 24       |    3200.00 |
| 42 | Teclado Mecanico    |     950.00 |
| 43 | Mouse Inalambrico   |     290.00 |
| 44 | Disco Externo 2TB   |    1850.00 |
| 45 | Laptop Dell         |   11500.00 |
| 46 | Laptop Lenovo       |    9800.00 |
| 47 | Smart TV 43         |    6800.00 |
| 48 | Smart TV 55         |    9500.00 |
| 49 | Repetidor WiFi      |     420.00 |
| 50 | Mini Bocina         |     250.00 |
+----+---------------------+------------+
50 rows in set (0.001 sec)

MariaDB [oxxito]> SELECT id, nombre_producto, CEILING(precio_publico) AS hacia_arriba
    -> FROM productos;
+----+---------------------+--------------+
| id | nombre_producto     | hacia_arriba |
+----+---------------------+--------------+
|  1 | Laptop HP           |        10500 |
|  2 | Mouse Logitech      |          180 |
|  3 | Teclado Gamer       |          550 |
|  4 | Monitor Samsung     |         2900 |
|  5 | Impresora Epson     |         2500 |
|  6 | Memoria USB 32GB    |          150 |
|  7 | Disco Duro 1TB      |          990 |
|  8 | SSD 512GB           |         1200 |
|  9 | Audifonos Sony      |          650 |
| 10 | Webcam HD           |          450 |
| 11 | Tablet Lenovo       |         3200 |
| 12 | Smartphone Xiaomi   |         4500 |
| 13 | Cargador USB-C      |          190 |
| 14 | Cable HDMI          |          140 |
| 15 | Bocina Bluetooth    |          750 |
| 16 | Router TP-Link      |          950 |
| 17 | Camara Canon        |         5800 |
| 18 | Microfono USB       |          650 |
| 19 | Control Xbox        |         1300 |
| 20 | Control PS5         |         1450 |
| 21 | Ventilador USB      |          170 |
| 22 | Power Bank 10000    |          450 |
| 23 | Smartwatch Huawei   |         1700 |
| 24 | Proyector LED       |         3400 |
| 25 | Memoria RAM 8GB     |          800 |
| 26 | Memoria RAM 16GB    |         1300 |
| 27 | Procesador Ryzen 5  |         3600 |
| 28 | Tarjeta Grafica GTX |         6500 |
| 29 | Fuente Poder 600W   |          900 |
| 30 | Gabinete Gamer      |         1650 |
| 31 | Silla Gamer         |         2500 |
| 32 | Escritorio Gamer    |         3000 |
| 33 | Lampara LED         |          160 |
| 34 | Calculadora Casio   |          250 |
| 35 | Mochila Laptop      |          500 |
| 36 | Multicontacto       |          220 |
| 37 | Adaptador USB       |          120 |
| 38 | Lector SD           |          150 |
| 39 | Drone Mini          |         2500 |
| 40 | Camara Web Pro      |         1000 |
| 41 | Monitor LG 24       |         3200 |
| 42 | Teclado Mecanico    |          950 |
| 43 | Mouse Inalambrico   |          290 |
| 44 | Disco Externo 2TB   |         1850 |
| 45 | Laptop Dell         |        11500 |
| 46 | Laptop Lenovo       |         9800 |
| 47 | Smart TV 43         |         6800 |
| 48 | Smart TV 55         |         9500 |
| 49 | Repetidor WiFi      |          420 |
| 50 | Mini Bocina         |          250 |
+----+---------------------+--------------+
50 rows in set (0.001 sec)

MariaDB [oxxito]> SELECT id, nombre_producto, FLOOR(precio_publico) AS hacia_abajo
    -> FROM productos;
+----+---------------------+-------------+
| id | nombre_producto     | hacia_abajo |
+----+---------------------+-------------+
|  1 | Laptop HP           |       10500 |
|  2 | Mouse Logitech      |         180 |
|  3 | Teclado Gamer       |         550 |
|  4 | Monitor Samsung     |        2900 |
|  5 | Impresora Epson     |        2500 |
|  6 | Memoria USB 32GB    |         150 |
|  7 | Disco Duro 1TB      |         990 |
|  8 | SSD 512GB           |        1200 |
|  9 | Audifonos Sony      |         650 |
| 10 | Webcam HD           |         450 |
| 11 | Tablet Lenovo       |        3200 |
| 12 | Smartphone Xiaomi   |        4500 |
| 13 | Cargador USB-C      |         190 |
| 14 | Cable HDMI          |         140 |
| 15 | Bocina Bluetooth    |         750 |
| 16 | Router TP-Link      |         950 |
| 17 | Camara Canon        |        5800 |
| 18 | Microfono USB       |         650 |
| 19 | Control Xbox        |        1300 |
| 20 | Control PS5         |        1450 |
| 21 | Ventilador USB      |         170 |
| 22 | Power Bank 10000    |         450 |
| 23 | Smartwatch Huawei   |        1700 |
| 24 | Proyector LED       |        3400 |
| 25 | Memoria RAM 8GB     |         800 |
| 26 | Memoria RAM 16GB    |        1300 |
| 27 | Procesador Ryzen 5  |        3600 |
| 28 | Tarjeta Grafica GTX |        6500 |
| 29 | Fuente Poder 600W   |         900 |
| 30 | Gabinete Gamer      |        1650 |
| 31 | Silla Gamer         |        2500 |
| 32 | Escritorio Gamer    |        3000 |
| 33 | Lampara LED         |         160 |
| 34 | Calculadora Casio   |         250 |
| 35 | Mochila Laptop      |         500 |
| 36 | Multicontacto       |         220 |
| 37 | Adaptador USB       |         120 |
| 38 | Lector SD           |         150 |
| 39 | Drone Mini          |        2500 |
| 40 | Camara Web Pro      |        1000 |
| 41 | Monitor LG 24       |        3200 |
| 42 | Teclado Mecanico    |         950 |
| 43 | Mouse Inalambrico   |         290 |
| 44 | Disco Externo 2TB   |        1850 |
| 45 | Laptop Dell         |       11500 |
| 46 | Laptop Lenovo       |         9800 |
| 47 | Smart TV 43         |         6800 |
| 48 | Smart TV 55         |         9500 |
| 49 | Repetidor WiFi      |         420 |
| 50 | Mini Bocina         |         250 |
+----+---------------------+-------------+
50 rows in set (0.001 sec)

MariaDB [oxxito]> SELECT id, nombre_producto, TRUNCATE(precio_publico, 1) AS truncado
    -> FROM productos;
+----+---------------------+----------+
| id | nombre_producto     | truncado |
+----+---------------------+----------+
|  1 | Laptop HP           |  10500.0 |
|  2 | Mouse Logitech      |    180.0 |
|  3 | Teclado Gamer       |    550.0 |
|  4 | Monitor Samsung     |   2900.0 |
|  5 | Impresora Epson     |   2500.0 |
|  6 | Memoria USB 32GB    |    150.0 |
|  7 | Disco Duro 1TB      |    990.0 |
|  8 | SSD 512GB           |   1200.0 |
|  9 | Audifonos Sony      |    650.0 |
| 10 | Webcam HD           |    450.0 |
| 11 | Tablet Lenovo       |   3200.0 |
| 12 | Smartphone Xiaomi   |   4500.0 |
| 13 | Cargador USB-C      |    190.0 |
| 14 | Cable HDMI          |    140.0 |
| 15 | Bocina Bluetooth    |    750.0 |
| 16 | Router TP-Link      |    950.0 |
| 17 | Camara Canon        |   5800.0 |
| 18 | Microfono USB       |    650.0 |
| 19 | Control Xbox        |   1300.0 |
| 20 | Control PS5         |   1450.0 |
| 21 | Ventilador USB      |    170.0 |
| 22 | Power Bank 10000    |    450.0 |
| 23 | Smartwatch Huawei   |   1700.0 |
| 24 | Proyector LED       |   3400.0 |
| 25 | Memoria RAM 8GB     |    800.0 |
| 26 | Memoria RAM 16GB    |   1300.0 |
| 27 | Procesador Ryzen 5  |   3600.0 |
| 28 | Tarjeta Grafica GTX |   6500.0 |
| 29 | Fuente Poder 600W   |    900.0 |
| 30 | Gabinete Gamer      |   1650.0 |
| 31 | Silla Gamer         |   2500.0 |
| 32 | Escritorio Gamer    |   3000.0 |
| 33 | Lampara LED         |    160.0 |
| 34 | Calculadora Casio   |    250.0 |
| 35 | Mochila Laptop      |    500.0 |
| 36 | Multicontacto       |    220.0 |
| 37 | Adaptador USB       |    120.0 |
| 38 | Lector SD           |    150.0 |
| 39 | Drone Mini          |   2500.0 |
| 40 | Camara Web Pro      |   1000.0 |
| 41 | Monitor LG 24       |   3200.0 |
| 42 | Teclado Mecanico    |    950.0 |
| 43 | Mouse Inalambrico   |    290.0 |
| 44 | Disco Externo 2TB   |   1850.0 |
| 45 | Laptop Dell         |  11500.0 |
| 46 | Laptop Lenovo       |    9800.0 |
| 47 | Smart TV 43         |   6800.0 |
| 48 | Smart TV 55         |   9500.0 |
| 49 | Repetidor WiFi      |    420.0 |
| 50 | Mini Bocina         |    250.0 |
+----+---------------------+----------+
50 rows in set (0.001 sec)

MariaDB [oxxito]> SELECT id, nombre_producto, SIGN(stock) AS signo_stock
    -> FROM productos;
+----+---------------------+-------------+
| id | nombre_producto     | signo_stock |
+----+---------------------+-------------+
|  1 | Laptop HP           |           1 |
|  2 | Mouse Logitech      |           1 |
|  3 | Teclado Gamer       |           1 |
|  4 | Monitor Samsung     |           1 |
|  5 | Impresora Epson     |           1 |
|  6 | Memoria USB 32GB    |           1 |
|  7 | Disco Duro 1TB      |           1 |
|  8 | SSD 512GB           |           1 |
|  9 | Audifonos Sony      |           1 |
| 10 | Webcam HD           |           1 |
| 11 | Tablet Lenovo       |           1 |
| 12 | Smartphone Xiaomi   |           1 |
| 13 | Cargador USB-C      |           1 |
| 14 | Cable HDMI          |           1 |
| 15 | Bocina Bluetooth    |           1 |
| 16 | Router TP-Link      |           1 |
| 17 | Camara Canon        |           1 |
| 18 | Microfono USB       |           1 |
| 19 | Control Xbox        |           1 |
| 20 | Control PS5         |           1 |
| 21 | Ventilador USB      |           1 |
| 22 | Power Bank 10000    |           1 |
| 23 | Smartwatch Huawei   |           1 |
| 24 | Proyector LED       |           1 |
| 25 | Memoria RAM 8GB     |           1 |
| 26 | Memoria RAM 16GB    |           1 |
| 27 | Procesador Ryzen 5  |           1 |
| 28 | Tarjeta Grafica GTX |           1 |
| 29 | Fuente Poder 600W   |           1 |
| 30 | Gabinete Gamer      |           1 |
| 31 | Silla Gamer         |           1 |
| 32 | Escritorio Gamer    |           1 |
| 33 | Lampara LED         |           1 |
| 34 | Calculadora Casio   |           1 |
| 35 | Mochila Laptop      |           1 |
| 36 | Multicontacto       |           1 |
| 37 | Adaptador USB       |           1 |
| 38 | Lector SD           |           1 |
| 39 | Drone Mini          |           1 |
| 40 | Camara Web Pro      |           1 |
| 41 | Monitor LG 24       |           1 |
| 42 | Teclado Mecanico    |           1 |
| 43 | Mouse Inalambrico   |           1 |
| 44 | Disco Externo 2TB   |           1 |
| 45 | Laptop Dell         |           1 |
| 46 | Laptop Lenovo       |           1 |
| 47 | Smart TV 43         |           1 |
| 48 | Smart TV 55         |           1 |
| 49 | Repetidor WiFi      |           1 |
| 50 | Mini Bocina         |           1 |
+----+---------------------+-------------+
50 rows in set (0.001 sec)

CUANTO VALE MI INVENTARIO?

MariaDB [oxxito]> SELECT SUM(precio_compra * stock) AS valor_inventario
    -> FROM productos;
+------------------+
| valor_inventario |
+------------------+
|        1091470.00 |
+------------------+
1 row in set (0.001 sec)

CUANTO VOY A GANAR SI VENDO TODO ?

MariaDB [oxxito]> SELECT SUM((precio_publico - precio_compra) * stock) AS ganancia_total
    -> FROM productos;
+----------------+
| ganancia_total |
+----------------+
|       379930.00 |
+----------------+
1 row in set (0.001 sec)</code></pre>
                </div>
            </div>
        `,
        14: `
            <hr class="separator">
            <div class="info-grid">
                <div class="info-card-text">
                    <h3>Funciones de Fecha y Hora (Consola Completa)</h3>
                    <p>A continuación se muestra la secuencia completa de comandos ejecutados en la base de datos "salon" para explorar funciones temporales y el análisis de registros:</p>
                    
                    <pre><code class="language-sql">MariaDB [(none)]> use salon;
Database changed
MariaDB [salon]> SELECT NOW();
+---------------------+
| NOW()               |
+---------------------+
| 2026-06-10 11:50:50 |
+---------------------+
1 row in set (0.029 sec)

MariaDB [salon]> SELECT CURDATE();
+------------+
| CURDATE()  |
+------------+
| 2026-06-10 |
+------------+
1 row in set (0.023 sec)

MariaDB [salon]> SELECT CURTIME();
+-----------+
| CURTIME() |
+-----------+
| 11:51:13  |
+-----------+
1 row in set (0.028 sec)

MariaDB [salon]> SELECT UTC_DATE();
+------------+
| UTC_DATE() |
+------------+
| 2026-06-10 |
+------------+
1 row in set (0.022 sec)

MariaDB [salon]> SELECT UTC_TIME();
+------------+
| UTC_TIME() |
+------------+
| 17:52:24   |
+------------+
1 row in set (0.001 sec)

MariaDB [salon]> SELECT UTC_TIMESTAMP();
+---------------------+
| UTC_TIMESTAMP()     |
+---------------------+
| 2026-06-10 17:52:32 |
+---------------------+
1 row in set (0.000 sec)

MariaDB [salon]> SELECT YEAR(NOW());
+-------------+
| YEAR(NOW()) |
+-------------+
|        2026 |
+-------------+
1 row in set (0.000 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT MONTH(NOW());
+--------------+
| MONTH(NOW()) |
+--------------+
|            6 |
+--------------+
1 row in set (0.001 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT DAY(NOW());
+------------+
| DAY(NOW()) |
+------------+
|         10 |
+------------+
1 row in set (0.001 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT HOUR(NOW());
+-------------+
| HOUR(NOW()) |
+-------------+
|          11 |
+-------------+
1 row in set (0.000 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT MINUTE(NOW());
+---------------+
| MINUTE(NOW()) |
+---------------+
|            52 |
+---------------+
1 row in set (0.000 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT SECOND(NOW());
+---------------+
| SECOND(NOW()) |
+---------------+
|            57 |
+---------------+
1 row in set (0.001 sec)

MariaDB [salon]> SELECT DAYOFWEEK(NOW());
+------------------+
| DAYOFWEEK(NOW()) |
+------------------+
|                4 |
+------------------+
1 row in set (0.023 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT WEEKDAY(NOW());
+----------------+
| WEEKDAY(NOW()) |
+----------------+
|              2 |
+----------------+
1 row in set (0.001 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT DAYOFMONTH(NOW());
+-------------------+
| DAYOFMONTH(NOW()) |
+-------------------+
|                10 |
+-------------------+
1 row in set (0.000 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT DAYOFYEAR(NOW());
+------------------+
| DAYOFYEAR(NOW()) |
+------------------+
|              161 |
+------------------+
1 row in set (0.001 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT WEEK(NOW());
+-------------+
| WEEK(NOW()) |
+-------------+
|          23 |
+-------------+
1 row in set (0.001 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT QUARTER(NOW());
+----------------+
| QUARTER(NOW()) |
+----------------+
|              2 |
+----------------+
1 row in set (0.000 sec)

MariaDB [salon]> SELECT DATE_FORMAT(NOW(), '%d/%m/%Y');
+--------------------------------+
| DATE_FORMAT(NOW(), '%d/%m/%Y') |
+--------------------------------+
| 10/06/2026                     |
+--------------------------------+
1 row in set (0.022 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT DATE_FORMAT(NOW(), '%Y-%m-%d');
+--------------------------------+
| DATE_FORMAT(NOW(), '%Y-%m-%d') |
+--------------------------------+
| 2026-06-10                     |
+--------------------------------+
1 row in set (0.000 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT DATE_FORMAT(NOW(), '%W, %d de %M de %Y');
+------------------------------------------+
| DATE_FORMAT(NOW(), '%W, %d de %M de %Y') |
+------------------------------------------+
| Wednesday, 10 de June de 2026            |
+------------------------------------------+
1 row in set (0.001 sec)

MariaDB [salon]>
MariaDB [salon]> SELECT DATE_FORMAT(NOW(), '%H:%i:%s');
+--------------------------------+
| DATE_FORMAT(NOW(), '%H:%i:%s') |
+--------------------------------+
| 11:57:13                       |
+--------------------------------+
1 row in set (0.000 sec)


MariaDB [salon]> SELECT nombre,
    ->        TIMESTAMPDIFF(YEAR, FechaDeNacimiento, CURDATE()) AS edad_anios,
    ->        DATEDIFF(CURDATE(), FechaDeNacimiento) AS dias_vividos
    -> FROM alumno
    -> WHERE id = 21;
ERROR 1054 (42S22): Unknown column 'FechaDeNacimiento' in 'field list'
MariaDB [salon]> SELECT nombre,
    ->        TIMESTAMPDIFF(YEAR, FechaNacimiento, CURDATE()) AS edad_anios,
    ->        DATEDIFF(CURDATE(), FechaNacimiento) AS dias_vividos
    -> FROM alumno
    -> WHERE id = 21;
+---------+------------+--------------+
| nombre  | edad_anios | dias_vividos |
+---------+------------+--------------+
| Charbel |         16 |         6198 |
+---------+------------+--------------+
1 row in set (0.039 sec)

MariaDB [salon]> SELECT nombre,
    ->        CONCAT(
    ->            TIMESTAMPDIFF(YEAR, FechaNacimineto, CURDATE()),
    ->            ' años y ',
    ->            DATEDIFF(CURDATE(), FechaNacimineto)
    ->            - (TIMESTAMPDIFF(YEAR, FechaNacimineto, CURDATE()) * 365),
    ->            ' dias'
    ->        ) AS edad
    -> FROM alumno
    -> WHERE id = 21;
ERROR 1054 (42S22): Unknown column 'FechaNacimineto' in 'field list'
MariaDB [salon]> SELECT nombre,
    ->        CONCAT(
    ->            TIMESTAMPDIFF(YEAR, FechaNacimiento, CURDATE()),
    ->            ' años y ',
    ->            DATEDIFF(
    ->                CURDATE(),
    ->                DATE_ADD(
    ->                    FechaNacimiento,
    ->                    INTERVAL TIMESTAMPDIFF(YEAR, FechaNacimiento, CURDATE()) YEAR
    ->                )
    ->            ),
    ->            ' dias'
    ->        ) AS edad
    -> FROM alumno
    -> WHERE id = 21;
+---------+--------------------+
| nombre  | edad               |
+---------+--------------------+
| Charbel | 16 años y 354 dias |
+---------+--------------------+
1 row in set (0.038 sec)</code></pre>
                </div>
            </div>
        `,
    };

    // Función para actualizar el texto inferior en pantalla
    function actualizarTexto(temaId) {
        const contenido = textosPorTema[temaId];
        if (contenido) {
            dynamicTextContainer.innerHTML = contenido;
            dynamicTextContainer.style.display = 'block';
        } else {
            dynamicTextContainer.innerHTML = '';
            dynamicTextContainer.style.display = 'none'; // Se oculta por completo si no hay texto definido
        }
    }

    function cargarImagen(nombreBase) {
        placeholderCard.classList.add('hidden');

        // Primera imagen
        visualGuide.style.display = 'block';
        visualGuide.src = `img/${nombreBase}.png`;
        visualGuide.onerror = () => {
            visualGuide.style.display = 'none';
            placeholderText.textContent = `Coloca la imagen "${nombreBase}.png" en la carpeta img/`;
            placeholderCard.classList.remove('hidden');
        };

        // Segunda imagen
        visualGuide2.src = `img/${nombreBase}_C.png`;
        visualGuide2.style.display = 'block';
        visualGuide2.onerror = () => {
            visualGuide2.style.display = 'none';
        };
    }

    // Cargar tema 1 al iniciar la aplicación (Imagen + Texto)
    cargarImagen(imagenesPorTema[1]);
    actualizarTexto(1);

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const temaId = item.getAttribute('data-tema');
            const temaTexto = item.querySelector('.menu-text').textContent;
            const numeroTexto = item.querySelector('.menu-number').textContent;

            currentTitle.textContent = `${parseInt(numeroTexto)}. ${temaTexto}`;

            const nombreBase = imagenesPorTema[temaId];
            if (nombreBase) cargarImagen(nombreBase);

            // Actualiza el texto correspondiente al presionar el menú
            actualizarTexto(temaId);
        });
    });
});