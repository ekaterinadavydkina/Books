
export interface IBook {
    getTitle(): string;
    getAuthor(): string;
    getYear(): number;
    isCheckedOut(): boolean; 
    checkout(): void;
    returnBook(): void;
  }
  
  export abstract class Book implements IBook {
    protected title: string;
    protected author: string;
    protected year: number;
    protected checkedOut: boolean; 
  
    constructor(title: string, author: string, year: number) {
      this.title = title;
      this.author = author;
      this.year = year;
      this.checkedOut = false; 
    }
  
    public getTitle(): string {
      return this.title;
    }
    public getAuthor(): string {
      return this.author;
    }
    public getYear(): number {
      return this.year;
    }
    public isCheckedOut(): boolean {
      return this.checkedOut;
    }
    public checkout(): void {
      if (!this.checkedOut) {
        this.checkedOut = true;
      }
    }
    public returnBook(): void {
      if (this.checkedOut) {
        this.checkedOut = false;
      }
    }
  }
  
  
  export class LibraryBook extends Book {
    constructor(title: string, author: string, year: number) {
      super(title, author, year);
    }
  }
  
 
  export class DigitalBook extends Book {
    constructor(title: string, author: string, year: number) {
      super(title, author, year);
    }
  }
  
  
  export class Library {
    private books: (LibraryBook | DigitalBook)[] = [];
  
    public addBook(book: LibraryBook | DigitalBook): void {
      this.books.push(book);
    }
  
    public getAllBooks(): (LibraryBook | DigitalBook)[] {
      return this.books;
    }
  
    public checkoutBook(title: string): boolean {
      const book = this.books.find(b => b.getTitle() === title);
      if (book && !book.isCheckedOut()) {
        book.checkout();
        return true;
      }
      return false;
    }
  
    public returnBook(title: string): boolean {
      const book = this.books.find(b => b.getTitle() === title);
      if (book && book.isCheckedOut()) {
        book.returnBook();
        return true;
      }
      return false;
    }
  }