-- Up Migration

CREATE TABLE professors (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL
);

-- lower(): "Ana@a.rs" i "ana@a.rs" su isti email.
CREATE UNIQUE INDEX professors_email_unique ON professors (lower(email));

CREATE TABLE students (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  index_number TEXT NOT NULL
);

CREATE UNIQUE INDEX students_index_number_unique ON students (lower(index_number));

CREATE TABLE subjects (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  credits INTEGER NOT NULL CHECK (credits BETWEEN 1 AND 30),
  -- REFERENCES: baza ne dozvoljava brisanje profesora koji predaje predmet.
  professor_id INTEGER NOT NULL REFERENCES professors (id)
);

CREATE UNIQUE INDEX subjects_name_unique ON subjects (lower(name));
CREATE INDEX subjects_professor_id_index ON subjects (professor_id);

CREATE TABLE grades (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students (id),
  subject_id INTEGER NOT NULL REFERENCES subjects (id),
  value INTEGER NOT NULL CHECK (value BETWEEN 5 AND 10),
  -- Jedna ocena po studentu i predmetu.
  UNIQUE (student_id, subject_id)
);

CREATE INDEX grades_subject_id_index ON grades (subject_id);

-- Down Migration

DROP TABLE grades;
DROP TABLE subjects;
DROP TABLE students;
DROP TABLE professors;
