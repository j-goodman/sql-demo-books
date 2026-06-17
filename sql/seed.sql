-- Seed data for the books demo

INSERT INTO books (title, author, language, published_year)
VALUES
  ('The Great Gatsby', 'F. Scott Fitzgerald', 'English', 1925),
  ('La Peste', 'Albert Camus', 'French', 1947),
  ('Lord of the Flies', 'William Golding', 'English', 1954),
  ('Matrix', 'Lauren Groff', 'English', 2021),
  ('Cien años de soledad', 'Gabriel García Márquez', 'Spanish', 1967),
  ('The Sirens of Titan', 'Kurt Vonnegut', 'English', 1959),
  ('Flatland', 'Edwin A. Abbott', 'English', 1884),
  ('Battleship', 'Peter David', 'English', 2012),
  ('Strange Case of Dr Jekyll and Mr Hyde', 'Robert Louis Stevenson', 'English', 1886),
  ('Pride and Prejudice', 'Jane Austen', 'English', 1813)
ON CONFLICT (title, author) DO NOTHING;
