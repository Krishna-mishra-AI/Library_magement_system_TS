import { Person } from "./Person";

/**
 * Librarian - Extends Person demonstrating INHERITANCE.
 * Overrides getDetails() demonstrating POLYMORPHISM.
 */
export class Librarian extends Person {
  // private: employeeId is encapsulated within this class
  private employeeId: string;

  constructor(id: string, name: string, employeeId: string) {
    super(id, name);
    this.employeeId = employeeId;
  }

  public getEmployeeId(): string {
    return this.employeeId;
  }

  // POLYMORPHISM: overridden method - different behavior than Student
  public getDetails(): string {
    return `Librarian [ID: ${this.id}, Name: ${this.name}, Employee ID: ${this.employeeId}]`;
  }
}
