import { Library, LibraryBook, DigitalBook } from './library';
var library = new Library();
var book1 = new LibraryBook('Война и мир', 'Лев Толстой', 1869);
var book2 = new DigitalBook('Эпоха виртуальности', 'Иван Иванов', 2022);
library.addBook(book1);
library.addBook(book2);
library.checkoutBook('Война и мир');
library.checkoutBook('Эпоха виртуальности');
