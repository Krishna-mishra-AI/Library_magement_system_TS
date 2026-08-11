/**
 * Person - Abstract base class demonstrating INHERITANCE and ABSTRACTION.
 * Student and Librarian extend this class.
 */
export abstract class Person {
  // protected: accessible in this class and subclasses, but not from outside
  protected id: string;
  protected name: string;

  // Constructor - initializes common properties for all Person types
  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  // public getter - ENCAPSULATION: controlled access to protected property
  public getId(): string {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  // Abstract method - subclasses MUST override this (POLYMORPHISM)
  public abstract getDetails(): string;
}
