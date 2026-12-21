
CREATE DATABASE IF NOT EXISTS qkmf;
USE qkmf;

CREATE TABLE pacientet (
    id INT AUTO_INCREMENT PRIMARY KEY,
    emri VARCHAR(50) NOT NULL,
    mbiemri VARCHAR(50) NOT NULL,
    datelindja DATE,
    telefoni VARCHAR(20),
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE mjeket (
    id INT AUTO_INCREMENT PRIMARY KEY,
    emri VARCHAR(50) NOT NULL,
    mbiemri VARCHAR(50) NOT NULL,
    specializimi VARCHAR(100),
    telefoni VARCHAR(20),
    email VARCHAR(100)
);

CREATE TABLE terminet (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pacient_id INT NOT NULL,
    mjek_id INT NOT NULL,
    data DATE NOT NULL,
    ora TIME NOT NULL,
    arsyeja TEXT,
    statusi VARCHAR(30) DEFAULT 'Ne pritje',
    FOREIGN KEY (pacient_id) REFERENCES pacientet(id),
    FOREIGN KEY (mjek_id) REFERENCES mjeket(id)
);
