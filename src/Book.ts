import { IBook } from './IBook';

export abstract class Book implements IBook {
  protected title: string;
  protected author: string;
  protected year: number;

  constructor(title: string, author: string, year: number) {
    this.title = title;
    this.author = author;
    this.year = year;
  }

  public getTitle(): string {
    return this.title;
  }

  public abstract checkout(): void;
}