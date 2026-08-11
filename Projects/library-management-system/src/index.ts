import { Book } from "./models/Book";
import { Student } from "./models/Student";
import { Librarian } from "./models/Librarian";
import { Person } from "./models/Person";
import { Library } from "./services/Library";

function printSection(title: string): void {
  console.log(`\n--- ${title} ---`);
}

console.log("===== LIBRARY MANAGEMENT SYSTEM =====");

// 1. Create Library object
const library = new Library();

// 2. Create Book objects
const book1 = new Book("B001", "The Alchemist", "Paulo Coelho");
const book2 = new Book("B002", "Clean Code", "Robert C. Martin");
const book3 = new Book("B003", "1984", "George Orwell");

// 3. Add books to library
printSection("Adding Books");
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

// 4. Create Student objects
const student1 = new Student("P001", "Krishna", "STU101", "Computer Science");
const student2 = new Student("P002", "Priya", "STU102", "Information Technology");

// 5. Create Librarian object
const librarian = new Librarian("P003", "Mr. Sharma", "EMP501");

// 6. Demonstrate POLYMORPHISM using Person references
printSection("Polymorphism Demo (Person References)");
const people: Person[] = [student1, student2, librarian];

people.forEach((person) => {
  // Each call executes the overridden getDetails() of Student or Librarian
  console.log(person.getDetails());
});

library.addPerson(student1);
library.addPerson(student2);
library.addPerson(librarian);

// 7. Display all books
printSection("All Books");
library.displayBooks();

// 8. Search for a book
printSection("Search Book");
const searchQuery = "Alchemist";
console.log(`Searching for: "${searchQuery}"`);
const searchResults = library.searchBook(searchQuery);

if (searchResults.length > 0) {
  console.log("Search Result:");
  searchResults.forEach((book) => {
    console.log(`${book.getTitle()} - ${book.getAuthor()}`);
  });
} else {
  console.log("No books found matching your search.");
}

// 9. Issue a book to a student
printSection("Issue Book");
library.issueBook("B001", student1.getName());

// 10. Display books after issuing
printSection("All Books (After Issue)");
library.displayBooks();

// 11. Try issuing the same book again (should show error)
printSection("Issue Same Book Again (Error Demo)");
library.issueBook("B001", student2.getName());

// 12. Return the book
printSection("Return Book");
library.returnBook("B001");

// 13. Display books after returning
printSection("All Books (After Return)");
library.displayBooks();

// Additional demos
printSection("Search by Author");
const authorResults = library.searchBook("Orwell");
authorResults.forEach((book) => {
  console.log(`${book.getTitle()} - ${book.getAuthor()}`);
});

printSection("Return Non-Issued Book (Error Demo)");
library.returnBook("B002");

printSection("Issue Non-Existent Book (Error Demo)");
library.issueBook("B999", "Krishna");

console.log("\n===== DEMONSTRATION COMPLETE =====");
