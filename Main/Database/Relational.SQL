CREATE TABLE student_basic_info(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    admission_number VARCHAR(20) UNIQUE NOT NULL,
        class VARCHAR(20) NOT NULL,
        stream VARCHAR(50) NOT NULL
)
INSERT INTO student_basic_info(name,admission_number,class,stream,marks) VALUES
('John Doe', 'ADM001','FORM 1','North','90')
('Stephan Williams', 'ADM002','FORM 2', 'East','60')
('James Donnervan', 'ADM003','FORM 3', 'Central','60')
('Samantha Anderson', 'ADM004','FORM 4', 'West','60')
('Sammuel Jacob', 'ADM005','FORM 2', 'South','60')


SELECT *FROM student_basic_info ORDER BY name DESC
INSERT INFO SUM(marks)AS total_marks
SELECT SUM(marks)AS total_marks
FROM students
SELECT MAX(marks)AS highest_marks
FROM students
GROUP BY class;
SELECT MAX(marks)AS lowest_marks
GROUP BY marks;
SELECT AVG(marks)AS average_marks
FROM marks
