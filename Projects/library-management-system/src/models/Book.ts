/**
 * Book - Demonstrates ENCAPSULATION with private properties and public methods.
 */
export class Book {
  // private: cannot be modified directly from outside the class
  private bookId: string;
  private title: string;
  private author: string;
  private isIssued: boolean;

  constructor(bookId: string, title: string, author: string) {
    this.bookId = bookId;
    this.title = title;
    this.author = author;
    this.isIssued = false;
  }

  // public getters - ENCAPSULATION: safe read access to private fields
  public getBookId(): string {
    return this.bookId;
  }

  public getTitle(): string {
    return this.title;
  }

  public getAuthor(): string {
    return this.author;
  }

  public getIsIssued(): boolean {
    return this.isIssued;
  }

  // public methods control how book state changes (ENCAPSULATION)
  public issueBook(): boolean {
    if (this.isIssued) {
      return false;
    }
    this.isIssued = true;
    return true;
  }

  public returnBook(): boolean {
    if (!this.isIssued) {
      return false;
    }
    this.isIssued = false;
    return true;
  }

  public getDetails(): string {
    const status = this.isIssued ? "Issued" : "Available";
    return `ID: ${this.bookId}\nTitle: ${this.title}\nAuthor: ${this.author}\nStatus: ${status}`;
  }
}
