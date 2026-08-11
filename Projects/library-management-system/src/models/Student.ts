import { Person } from "./Person";

/**
 * Student - Extends Person demonstrating INHERITANCE.
 * Overrides getDetails() demonstrating POLYMORPHISM.
 */
export class Student extends Person {
  // private: only accessible within this class (ENCAPSULATION)
  private studentId: string;
  private course: string;

  constructor(id: string, name: string, studentId: string, course: string) {
  // super() calls parent constructor - INHERITANCE
    super(id, name);
    this.studentId = studentId;
    this.course = course;
  }

  public getStudentId(): string {
    return this.studentId;
  }

  public getCourse(): string {
    return this.course;
  }

  // POLYMORPHISM: overridden method - different behavior than Librarian
  public getDetails(): string {
    return `Student [ID: ${this.id}, Name: ${this.name}, Student ID: ${this.studentId}, Course: ${this.course}]`;
  }
}
