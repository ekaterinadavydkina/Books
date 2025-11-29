import React from 'react';

interface Book {
  title: string;
  author: string;
}

const Library: React.FC = () => {
  const books: Book[] = [
    { title: 'Книга 1', author: 'Автор 1' },
    { title: 'Книга 2', author: 'Автор 2' },
  ];

  return (
    <div>
      <h2>Библиотека</h2>
      <ul>
        {books.map((book, index) => (
          <li key={index}>
            <strong>{book.title}</strong> — {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Library;