import { Book } from './Book';

export class DigitalBook extends Book {
  constructor(title: string, author: string, year: number) {
    super(title, author, year);
  }

  public checkout(): void {
    console.log(`Книга "${this.title}" загружена на устройство.`);
  }
}