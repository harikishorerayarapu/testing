CREATE DATABASE IF NOT EXISTS company;
USE company;

CREATE TABLE IF NOT EXISTS student_info (
  student_id VARCHAR(30) PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  department VARCHAR(80) NOT NULL,
  date_of_birth DATE NOT NULL
);
