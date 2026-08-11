import { Book } from "../models/Book";
import { Person } from "../models/Person";
import { LibraryOperations } from "../interfaces/LibraryOperations";

/**
 * Library - Implements LibraryOperations INTERFACE.
 * Manages books in memory using arrays.
 */
export class Library implements LibraryOperations {
  // private array - ENCAPSULATION: books cannot be modified directly from outside
  private books: Book[] = [];
  private people: Person[] = [];

  public addBook(book: Book): void {
    const exists = this.books.some((b) => b.getBookId() === book.getBookId());
    if (exists) {
      console.log(`Book with ID "${book.getBookId()}" already exists.`);
      return;
    }
    this.books.push(book);
    console.log(`Book added successfully: ${book.getTitle()}`);
  }

  public addPerson(person: Person): void {
    this.people.push(person);
  }

  public issueBook(bookId: string, studentName: string): void {
    const book = this.findBookById(bookId);

    if (!book) {
      console.log(`Book with ID "${bookId}" not found.`);
      return;
    }

    if (book.getIsIssued()) {
      console.log(`Book "${book.getTitle()}" is already issued. Cannot issue again.`);
      return;
    }

    const success = book.issueBook();
    if (success) {
      console.log(`Book "${book.getTitle()}" issued successfully to ${studentName}.`);
    }
  }

  public returnBook(bookId: string): void {
    const book = this.findBookById(bookId);

    if (!book) {
      console.log(`Book with ID "${bookId}" not found.`);
      return;
    }

    if (!book.getIsIssued()) {
      console.log(`Book "${book.getTitle()}" is not currently issued. Cannot return.`);
      return;
    }

    const success = book.returnBook();
    if (success) {
      console.log(`Book "${book.getTitle()}" returned successfully.`);
    }
  }

  public searchBook(query: string): Book[] {
    const lowerQuery = query.toLowerCase();
    return this.books.filter(
      (book) =>
        book.getBookId().toLowerCase().includes(lowerQuery) ||
        book.getTitle().toLowerCase().includes(lowerQuery) ||
        book.getAuthor().toLowerCase().includes(lowerQuery)
    );
  }

  public displayBooks(): void {
    if (this.books.length === 0) {
      console.log("No books in the library.");
      return;
    }

    this.books.forEach((book, index) => {
      console.log(`\n[Book ${index + 1}]`);
      console.log(book.getDetails());
    });
  }

  public displayPeople(): void {
    if (this.people.length === 0) {
      console.log("No people registered.");
      return;
    }

  // POLYMORPHISM: calling getDetails() on Person references
  // Each object runs its own overridden version (Student or Librarian)
    this.people.forEach((person) => {
      console.log(person.getDetails());
    });
  }

  private findBookById(bookId: string): Book | undefined {
    return this.books.find((book) => book.getBookId() === bookId);
  }
}
