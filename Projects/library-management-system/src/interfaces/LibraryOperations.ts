import { Book } from "../models/Book";

/**
 * INTERFACE - defines a contract that Library class must implement.
 * Any class implementing this interface must provide all these methods.
 */
export interface LibraryOperations {
  addBook(book: Book): void;
  issueBook(bookId: string, studentName: string): void;
  returnBook(bookId: string): void;
  searchBook(query: string): Book[];
  displayBooks(): void;
}
