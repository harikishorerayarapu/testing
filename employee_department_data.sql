CREATE DATABASE IF NOT EXISTS company;
USE company;

CREATE TABLE IF NOT EXISTS departments (
  department_id INT PRIMARY KEY,
  department_name VARCHAR(80) NOT NULL UNIQUE,
  location VARCHAR(80) NOT NULL
);

CREATE TABLE IF NOT EXISTS employees (
  employee_id INT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  department_id INT NOT NULL,
  manager_id INT NULL,
  salary DECIMAL(10, 2) NOT NULL,
  hire_date DATE NOT NULL,
  CONSTRAINT fk_employees_department
    FOREIGN KEY (department_id) REFERENCES departments (department_id),
  CONSTRAINT fk_employees_manager
    FOREIGN KEY (manager_id) REFERENCES employees (employee_id)
);

INSERT INTO departments (department_id, department_name, location) VALUES
  (1, 'Engineering', 'Seattle'),
  (2, 'Sales', 'New York'),
  (3, 'Human Resources', 'Chicago'),
  (4, 'Finance', 'New York'),
  (5, 'Information Technology', 'Austin'),
  (6, 'Marketing', 'Los Angeles'),
  (7, 'Customer Support', 'Denver'),
  (8, 'Legal', 'Chicago'),
  (9, 'Product', 'Seattle'),
  (10, 'Operations', 'Austin');

INSERT INTO employees
  (employee_id, first_name, last_name, department_id, manager_id, salary, hire_date)
VALUES
  (1001, 'Maya', 'Patel', 1, NULL, 105000.00, '2018-03-12'),
  (1002, 'Liam', 'Chen', 1, 1001, 95000.00, '2020-07-20'),
  (1003, 'Sofia', 'Garcia', 1, 1001, 95000.00, '2022-01-10'),
  (1004, 'Noah', 'Williams', 5, NULL, 110000.00, '2017-11-06'),
  (1005, 'Ava', 'Johnson', 5, 1004, 100000.00, '2021-05-17'),
  (1006, 'Ethan', 'Brown', 2, NULL, 90000.00, '2019-08-26'),
  (1007, 'Isabella', 'Davis', 2, 1006, 80000.00, '2023-02-13'),
  (1008, 'Oliver', 'Wilson', 3, 1001, 78000.00, '2022-09-19'),
  (1009, 'Amelia', 'Martinez', 4, NULL, 100000.00, '2016-06-01'),
  (1010, 'Lucas', 'Anderson', 8, 1009, 85000.00, '2020-04-15');

-- Department join and employee counts, including departments with no employees.
SELECT
  d.department_name,
  COUNT(e.employee_id) AS employee_count,
  COALESCE(AVG(e.salary), 0) AS average_salary
FROM departments AS d
LEFT JOIN employees AS e ON e.department_id = d.department_id
GROUP BY d.department_id, d.department_name
ORDER BY d.department_id;

-- Rank employees by salary within their department; ties share a rank.
SELECT
  e.first_name,
  e.last_name,
  d.department_name,
  e.salary,
  DENSE_RANK() OVER (
    PARTITION BY e.department_id
    ORDER BY e.salary DESC
  ) AS department_salary_rank
FROM employees AS e
JOIN departments AS d ON d.department_id = e.department_id
ORDER BY d.department_id, department_salary_rank, e.employee_id;

-- Self-join employees to show each employee and their manager.
SELECT
  e.first_name AS employee_first_name,
  e.last_name AS employee_last_name,
  m.first_name AS manager_first_name,
  m.last_name AS manager_last_name
FROM employees AS e
LEFT JOIN employees AS m ON m.employee_id = e.manager_id
ORDER BY e.employee_id;
