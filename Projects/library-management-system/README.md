# Library Management System

An academic Object-Oriented Programming (OOP) project built with **TypeScript** and **Node.js**. Data is stored in memory using arrays — no database or external framework is used.

## Features

- Add Book
- Issue Book
- Return Book
- Search Book (by ID, title, or author)
- Display Books
- Polymorphism demo with Student and Librarian

## File Structure

```
library-management-system/
│
├── src/
│   ├── models/
│   │   ├── Person.ts       # Abstract base class
│   │   ├── Student.ts      # Extends Person
│   │   ├── Librarian.ts    # Extends Person
│   │   └── Book.ts         # Book entity
│   │
│   ├── interfaces/
│   │   └── LibraryOperations.ts  # Interface contract
│   │
│   ├── services/
│   │   └── Library.ts      # Implements LibraryOperations
│   │
│   └── index.ts            # Main demonstration program
│
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore
```

## OOP Concepts Used

| Concept | Where Demonstrated |
|---------|-------------------|
| **Constructor** | Every class (`Person`, `Student`, `Librarian`, `Book`, `Library`) |
| **Encapsulation** | Private fields in `Book`, `Student`, `Librarian`; public getters/methods |
| **Inheritance** | `Student` and `Librarian` extend `Person` |
| **Polymorphism** | `getDetails()` overridden in subclasses; `Person[]` references |
| **Interface** | `LibraryOperations` implemented by `Library` |
| **Access Modifiers** | `public`, `private`, `protected` used throughout |

### Encapsulation

- `Book` uses **private** properties (`bookId`, `title`, `author`, `isIssued`) and exposes them only through public getters and methods like `issueBook()` and `returnBook()`.
- External code cannot directly change `isIssued`; it must use the provided methods.

### Inheritance

- `Person` is an **abstract** base class with common `id` and `name` properties.
- `Student` and `Librarian` extend `Person` using `super()` in their constructors.

### Polymorphism

- `getDetails()` is abstract in `Person` and overridden in `Student` and `Librarian`.
- In `index.ts`, objects are stored in a `Person[]` array and `getDetails()` is called — each object runs its own version.

### Interface

- `LibraryOperations` defines methods: `addBook`, `issueBook`, `returnBook`, `searchBook`, `displayBooks`.
- `Library` class **implements** this interface.

### Access Modifiers

- **public**: Methods accessible from anywhere (e.g., `getDetails()`, `addBook()`).
- **private**: Internal data hidden from outside (e.g., `Book.isIssued`, `Student.studentId`).
- **protected**: Shared with subclasses but not outside (e.g., `Person.id`, `Person.name`).

## Installation

```bash
npm install
```

## How to Run

### Development (direct TypeScript execution)

```bash
npm run dev
```

### Build and Run

```bash
npm run build
npm start
```

## Example Output

```
===== LIBRARY MANAGEMENT SYSTEM =====

--- Adding Books ---
Book added successfully: The Alchemist
Book added successfully: Clean Code
Book added successfully: 1984

--- Polymorphism Demo (Person References) ---
Student [ID: P001, Name: Krishna, Student ID: STU101, Course: Computer Science]
Student [ID: P002, Name: Priya, Student ID: STU102, Course: Information Technology]
Librarian [ID: P003, Name: Mr. Sharma, Employee ID: EMP501]

--- All Books ---

[Book 1]
ID: B001
Title: The Alchemist
Author: Paulo Coelho
Status: Available

--- Search Book ---
Searching for: "Alchemist"
Search Result:
The Alchemist - Paulo Coelho

--- Issue Book ---
Book "The Alchemist" issued successfully to Krishna.

--- Return Book ---
Book "The Alchemist" returned successfully.
```

## Author

Academic OOP Project — suitable for viva and practical examination.
