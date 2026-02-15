CREATE DATABASE library;

Use library;

CREATE TABLE books (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL,
    author VARCHAR(100),
    available BOOLEAN DEFAULT TRUE
);

INSERT INTO books (title, author)
VALUES
('The Alchemist', 'Paulo Coelho'),
('DBMS Concepts', 'Awet Fesseha'),
('1984', 'George Orwell');

SELECT * FROM books WHERE available = TRUE;

UPDATE books SET available = FALSE WHERE title = '1984';

DELETE FROM books WHERE author='Unknown';

-- Comprehensive SQL Assignment __ Part 1 and 2

CREATE DATABASE university;

USE university;

CREATE TABLE Students (
    Student_id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(150) UNIQUE
);

ALTER TABLE Students
ADD enrollement_date DATE;

RENAME TABLE Students TO enrollement_students;

DROP TABLE IF EXISTS temp_logs;

INSERT INTO enrolled_students (name, email,enrollement_date)
VALUES
('Anne Marie',  'annemarie@gmail.com', '2024-09-01'),
('Emmy Nshuti', 'emmynshuti@rca.ac.rw', '2024-09-01'),
('Test User', 'test.user@gmail.com', '2024-09-03');

SELECT * FROM enrolled_students WHERE email LIKE '%@rca.ac.rw';

UPDATE enrolled_students SET name= 'Hilaire' WHERE id= 2;

DELETE FROM enrolled_students WHERE name= 'Test User';

SELECT * FROM enrolled_students;


-- SQL Practice : Exercise 2 'bookstore'
CREATE DATABASE bookstore;

USE bookstore;

CREATE TABLE books (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    author VARCHAR(100),
    price DECIMAL(6,2) CHECK (price >= 0),
    in_stock BOOLEAN DEFAULT TRUE
);

INSERT INTO books (title, author, price)
VALUES
('Database Systems', 'Elmasri & Navathe', 18.50),
('Learning SQL', 'Alan Beaulieu', 24.99),
('Sample Book', 'Unknown Author', 10.00);

SELECT * FROM books WHERE price < 20;

UPDATE books SET price = 24.99 WHERE title = 'Database Systems';

DELETE FROM books
WHERE title = 'Sample Book';

ALTER TABLE books
ADD genre VARCHAR(50);

UPDATE books
SET genre = 'Fiction'
WHERE price = (SELECT MAX(price) FROM books);
