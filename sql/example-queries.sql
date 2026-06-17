-- 1) View all books
SELECT *
FROM books
ORDER BY title;

-- 2) Add one book
INSERT INTO books (title, author, language, published_year)
VALUES ('Dune', 'Frank Herbert', 'English', 1965)
ON CONFLICT (title, author) DO NOTHING;

-- 3) Update one book by title
UPDATE books
SET language = 'French'
WHERE title = 'La Peste';

-- 4) Delete one book by title
DELETE FROM books
WHERE title = 'Battleship';
