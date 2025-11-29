import React, { useState } from 'react';
import { Library, LibraryBook, DigitalBook } from './library';

function App() {
  const [library, setLibrary] = useState(() => {
    const lib = new Library();

    const book1 = new LibraryBook('Война и мир', 'Лев Толстой', 1869);
    const book2 = new DigitalBook('Эпоха виртуальности', 'Иван Иванов', 2022);

    lib.addBook(book1);
    lib.addBook(book2);

    
    lib.checkoutBook('Война и мир');
    lib.checkoutBook('Эпоха виртуальности');

    return lib;
  });

  
  const handleRefresh = () => {
    const newLib = new Library();

    for (const book of library.getAllBooks()) {
      let newBook;

      if (book instanceof DigitalBook) {
        newBook = new DigitalBook(book.getTitle(), book.getAuthor(), book.getYear());
      } else if (book instanceof LibraryBook) {
        newBook = new LibraryBook(book.getTitle(), book.getAuthor(), book.getYear());
      } else {
        continue;
      }

      
      if (book.isCheckedOut()) {
        
      } else {
        newBook.checkout(); 
      }

      newLib.addBook(newBook);
    }
    setLibrary(newLib);
  };

  
  const books = Array.from(library.getAllBooks());

  return (
    <div>
      <h1>Библиотека</h1>
      <button onClick={handleRefresh}>Обновить статус книг</button>
      <ul>
        {books.map((book, index) => (
          <li key={index}>
            {book.getTitle()} — {book.getAuthor()} ({book.getYear()}) — {book.isCheckedOut() ? 'на прокате' : 'доступна'}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;