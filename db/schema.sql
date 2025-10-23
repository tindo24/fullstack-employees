DROP TABLE IF EXISTS employees;

--CREATE TABLE employees

CREATE TABLE employees(
    id serial PRIMARY KEY,
    name text  NOT ULL,
    birthday date NOT NULL ,
    salary integer NOT NULL
);

