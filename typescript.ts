// ============================================================================
// TYPESCRIPT MASTERY JOURNEY
// ============================================================================
// Welcome, future TypeScript developer!
// 
// This comprehensive guide will take you from TypeScript beginner to confident
// developer through 6 progressive levels with hands-on practice.
//
// ============================================================================
// CRITICAL: LEARNING METHODOLOGY FOR MAXIMUM RETENTION
// ============================================================================
//
// FOR BEST LEARNING RESULTS, FOLLOW THIS PROCESS:
//
// WHEN WRITING CODE (Practice Prompts):
// --------------------------------------------
// TURN OFF:
//   - Autocomplete / IntelliSense
//   - AI coding assistants (GitHub Copilot, etc.)
//   - Code suggestions
//
// WHY? You need to actively recall syntax from memory. This strengthens
// neural pathways and builds genuine understanding. Relying on autocomplete
// prevents deep learning and makes you dependent on tools.
//
// HOW TO DISABLE IN VS CODE:
//   1. Settings > Editor > Suggest > uncheck "Quick Suggestions"
//   2. Or: Ctrl+Shift+P > "Preferences: Configure Language Specific Settings"
//      > TypeScript > set "editor.quickSuggestions" to false
//   3. GitHub Copilot: Click Copilot icon in status bar > Disable Completions
//
// AFTER WRITING CODE (Checking Phase):
// --------------------------------------------
// TURN ON:
//   - IntelliSense
//   - Type checking  
//   - Error highlighting
//   - AI assistants for explanations
//
// WHY? Now you want immediate feedback. TypeScript's type system will show
// you where you went wrong. Use AI to explain errors you don't understand.
//
// THE LEARNING CYCLE:
// --------------------------------------------
// 1. Read the concept explanation below
// 2. Study the provided examples
// 3. TURN OFF autocomplete and AI assistance
// 4. Attempt the practice prompt from memory
// 5. TURN ON IntelliSense and type checking
// 6. Compile: tsc typescript.ts
// 7. Check for errors and fix them
// 8. Run: node typescript.js
// 9. Understand WHY any errors occurred
// 10. Move to the next section
//
// This approach may feel harder initially, but you'll learn 3-5x faster and
// retain knowledge much better. Trust the process!
//
// ADDITIONAL TIPS:
// --------------------------------------------
// - Type everything manually - never copy/paste
// - Make mistakes intentionally to see error messages
// - Test code after each section
// - Take notes in your own words
// - Build mini-projects after each level
// - Review previous levels regularly
// - Code daily, even if just 30 minutes
//
// Remember: Struggle is part of learning. If you're stuck for 15-20 minutes,
// that's productive struggle. After that, seek help, but try first!
//
// ============================================================================
// HOW TO USE THIS GUIDE
// ============================================================================
// 1. Read the explanations carefully
// 2. Study the examples - understand what each line does
// 3. Complete the practice prompts (with autocomplete OFF)
// 4. Compile and run: tsc typescript.ts && node typescript.js
// 5. Fix any errors (with autocomplete ON now)
// 6. Experiment - try breaking things to learn TypeScript's boundaries
// 7. Move to the next section when you're confident
//
// PROGRESSION: Don't rush! Each section builds on previous ones.
// Better to spend 2 hours truly understanding one concept than to
// skim through 5 concepts superficially.
//
// Every expert was once a beginner. You've got this!
// ============================================================================


// ============================================================================
// 📚 LEVEL 1: THE FUNDAMENTALS (Getting Your Feet Wet!)
// ============================================================================

// ----------------------------------------------------------------------------
// 1.1 VARIABLES & TYPE ANNOTATIONS
// ----------------------------------------------------------------------------
// 🎯 Why TypeScript? JavaScript is great, but types catch bugs before runtime!
// 
// In TypeScript, you can explicitly tell the compiler what type a variable is.
// This prevents silly mistakes like trying to add a number to a string!
//
// Syntax: let variableName: type = value;
//
// Basic types:
// - number: integers and decimals (42, 3.14, -7)
// - string: text ("hello", 'world', `template`)
// - boolean: true or false
// - any: opt-out of type checking (use sparingly!)
// - unknown: safer version of any (requires type checking before use)

// Examples:
let playerScore: number = 100;
let playerName: string = "Murtada";
let isGameActive: boolean = true;
let mysteryBox: any = "Could be anything!"; // Not recommended - loses type safety
let unknownData: unknown = "I need to be checked first"; // Better practice!

// 🎮 Practice Prompt: Create variables for a video game character
// Include: health (number), characterName (string), isAlive (boolean)
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 1.2 ARRAYS - COLLECTIONS OF DATA
// ----------------------------------------------------------------------------
// 🎯 Arrays store multiple values of the same type!
//
// Two ways to declare typed arrays:
// 1. Type[]: number[]
// 2. Array<Type>: Array<number>
//
// Both work the same, but Type[] is more common and cleaner.

// Examples:
let scores: number[] = [100, 95, 87, 92];
let exoticFruits: string[] = ["apple", "banana", "cherry"];
let flags: Array<boolean> = [true, false, true];

// Array methods work just like JavaScript:
scores.push(88);           // Add to end
let lastScore = scores.pop(); // Remove from end
let firstScore = scores[0];   // Access by index

// 🎮 Practice Prompt: Create an array of your top 5 favorite movies (strings)
// Then use a method to add another movie to the list
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 1.3 TYPE INFERENCE - TypeScript is Smart!
// ----------------------------------------------------------------------------
// 🎯 TypeScript can often figure out types automatically!
//
// If you initialize a variable, TypeScript infers the type.
// This keeps your code clean while maintaining type safety.

// Examples:
let autoNumber = 42;              // TypeScript knows this is a number
let autoString = "Hello";         // TypeScript knows this is a string
let autoArray = [1, 2, 3];       // TypeScript knows this is number[]

// autoNumber = "text"; // ❌ Error! TypeScript won't let you do this
// autoArray.push("string"); // ❌ Error! Only numbers allowed

// 🎮 Practice Prompt: Create 3 variables without type annotations
// Let TypeScript infer: a number, a string, and a boolean
// YOUR CODE HERE:





// 🎉 GREAT JOB! You've mastered the basics! Ready for more? Let's go! 🚀


// ============================================================================
// 📚 LEVEL 2: SHAPING YOUR DATA (Getting Structured!)
// ============================================================================

// ----------------------------------------------------------------------------
// 2.1 INTERFACES - BLUEPRINTS FOR OBJECTS
// ----------------------------------------------------------------------------
// 🎯 Interfaces define the structure (shape) of objects.
// Think of them as contracts - objects must follow the blueprint!
//
// Why use interfaces?
// - Catch typos in property names
// - Ensure required properties exist
// - Auto-completion in your editor
// - Self-documenting code

// Syntax:
// interface InterfaceName {
//   property1: type;
//   property2: type;
// }

// Examples:
interface User {
  id: number;
  username: string;
  email: string;
  isActive: boolean;
}

let newUser: User = {
  id: 1,
  username: "murtada_dev",
  email: "murtada@example.com",
  isActive: true
};

// let badUser: User = { id: 1 }; // ❌ Error! Missing required properties

interface Product {
  name: string;
  price: number;
  inStock: boolean;
}

// 🎮 Practice Prompt: Create a 'Car' interface with properties:
// brand (string), model (string), year (number), isElectric (boolean)
// Then create an object that matches this interface
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 2.2 OPTIONAL PROPERTIES - FLEXIBILITY WHEN YOU NEED IT
// ----------------------------------------------------------------------------
// 🎯 Not all properties need to be required!
// Use the ? symbol to make properties optional.
//
// Optional properties can be present or undefined.

// Examples:
interface BlogPost {
  title: string;
  content: string;
  author: string;
  publishedDate?: string;    // Optional - might not be published yet
  tags?: string[];           // Optional - might not have tags
}

let draftPost: BlogPost = {
  title: "Learning TypeScript",
  content: "TypeScript is awesome!",
  author: "Murtada"
  // No publishedDate or tags - that's okay!
};

let publishedPost: BlogPost = {
  title: "TypeScript Mastery",
  content: "I learned so much!",
  author: "Murtada",
  publishedDate: "2026-01-10",
  tags: ["typescript", "programming"]
};

// 🎮 Practice Prompt: Create a 'Person' interface with required properties
// firstName and lastName, and optional properties age and email
// Create two Person objects - one with all properties, one without optional ones
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 2.3 READONLY PROPERTIES - CONSTANTS IN INTERFACES
// ----------------------------------------------------------------------------
// 🎯 Sometimes you want properties that can't be changed after creation.
// Use the 'readonly' modifier!

// Examples:
interface Book {
  readonly isbn: string;     // Cannot be changed after creation
  title: string;
  author: string;
  pageCount: number;
}

let myBook: Book = {
  isbn: "978-3-16-148410-0",
  title: "TypeScript Handbook",
  author: "Microsoft",
  pageCount: 350
};

myBook.pageCount = 400;  // ✅ OK - not readonly
// myBook.isbn = "different"; // ❌ Error! Cannot reassign readonly property

// 🎮 Practice Prompt: Create a 'BankAccount' interface with:
// readonly accountNumber, ownerName, and balance
// Make only accountNumber readonly
// YOUR CODE HERE:





// 🎉 EXCELLENT PROGRESS! You're getting good at this! 🌟


// ============================================================================
// 📚 LEVEL 3: FUNCTIONS & LOGIC (Getting Functional!)
// ============================================================================

// ----------------------------------------------------------------------------
// 3.1 TYPED FUNCTIONS - SAFETY IN YOUR LOGIC
// ----------------------------------------------------------------------------
// 🎯 Functions in TypeScript can have typed parameters and return types!
// This prevents passing wrong argument types and ensures correct returns.
//
// Syntax:
// function functionName(param: type): returnType {
//   return value;
// }

// Examples:
function add(a: number, b: number): number {
  return a + b;
}

function greet(name: string): string {
  return `Hello, ${name}! Welcome to TypeScript! 🎉`;
}

function isEven(num: number): boolean {
  return num % 2 === 0;
}

// TypeScript catches errors at compile time:
// add(5, "10"); // ❌ Error! Can't add number and string
// isEven("text"); // ❌ Error! Expected number

let result: number = add(5, 10);
let message: string = greet("Murtada");
let check: boolean = isEven(42);

// Void return type - function doesn't return anything:
function logMessage(message: string): void {
  console.log(message);
}

// 🎮 Practice Prompt: Create a function called 'multiply' that takes two numbers
// and returns their product. Then create 'getFullName' that takes firstName and
// lastName (both strings) and returns the full name
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 3.2 OPTIONAL & DEFAULT PARAMETERS
// ----------------------------------------------------------------------------
// 🎯 Functions can have optional parameters (with ?) or default values!
// Optional parameters must come after required ones.

// Examples:
function createUser(name: string, age?: number): string {
  if (age) {
    return `User ${name} is ${age} years old`;
  }
  return `User ${name} (age unknown)`;
}

function greetPerson(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}!`;
}

console.log(createUser("Alice"));              // age is optional
console.log(createUser("Bob", 25));            // age provided
console.log(greetPerson("Charlie"));           // uses default "Hello"
console.log(greetPerson("Diana", "Hi"));       // custom greeting

// 🎮 Practice Prompt: Create a function 'calculatePrice' that takes price (number)
// and optional discount (number). Return the final price after discount.
// If no discount, return original price
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 3.3 ARROW FUNCTIONS - MODERN SYNTAX
// ----------------------------------------------------------------------------
// 🎯 Arrow functions provide shorter syntax. Works great with TypeScript types!
//
// Syntax:
// const functionName = (param: type): returnType => expression;

// Examples:
const square = (x: number): number => x * x;
const isAdult = (age: number): boolean => age >= 18;
const shout = (text: string): string => text.toUpperCase() + "!!!";

// Multi-line arrow functions:
const calculateArea = (width: number, height: number): number => {
  const area = width * height;
  return area;
};

// Arrow functions with no parameters:
const getRandomNumber = (): number => Math.random();

// 🎮 Practice Prompt: Create arrow functions for:
// 1. 'double' - takes a number, returns it doubled
// 2. 'isLongString' - takes a string, returns true if length > 10
// 3. 'makeExcited' - takes a string, adds "!!!" at the end
// YOUR CODE HERE:





// 🎉 FANTASTIC! You're becoming a TypeScript pro! Keep it up! 💪


// ============================================================================
// 📚 LEVEL 4: ADVANCED TYPES (Leveling Up!)
// ============================================================================

// ----------------------------------------------------------------------------
// 4.1 UNION TYPES - MULTIPLE POSSIBILITIES
// ----------------------------------------------------------------------------
// 🎯 Union types let a variable be one of several types!
// Use the | (pipe) symbol to create unions.
//
// This is useful when a value could legitimately be different types.

// Examples:
let id: number | string;
id = 101;        // ✅ OK
id = "USER_101"; // ✅ Also OK
// id = true;    // ❌ Error! Not in the union

function printId(id: number | string): void {
  console.log(`ID: ${id}`);
}

printId(42);         // ✅ Works
printId("ABC123");   // ✅ Works

// Type narrowing - checking which type it is:
function formatId(id: number | string): string {
  if (typeof id === "string") {
    return id.toUpperCase(); // TypeScript knows id is string here
  }
  return `ID-${id}`; // TypeScript knows id is number here
}

// 🎮 Practice Prompt: Create a function 'processValue' that accepts
// a parameter that can be number OR string. If number, return it doubled.
// If string, return its length
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 4.2 TYPE ALIASES - CUSTOM TYPE NAMES
// ----------------------------------------------------------------------------
// 🎯 Type aliases let you create custom names for types!
// Great for avoiding repetition and making code readable.
//
// Syntax: type AliasName = type;

// Examples:
type ID = number | string;
type Status = "pending" | "approved" | "rejected"; // Literal types!
type Coordinate = { x: number; y: number };

let userId: ID = 123;
let orderId: ID = "ORD-456";

let orderStatus: Status = "pending";
// orderStatus = "shipped"; // ❌ Error! Not in the allowed literal types

let point: Coordinate = { x: 10, y: 20 };

// Complex type alias:
type UserRole = "admin" | "editor" | "viewer";
type UserInfo = {
  id: ID;
  name: string;
  role: UserRole;
  isActive: boolean;
};

let admin: UserInfo = {
  id: 1,
  name: "Murtada",
  role: "admin",
  isActive: true
};

// 🎮 Practice Prompt: Create type aliases for:
// 1. 'Temperature' - can be number or string
// 2. 'Direction' - literal type with "north", "south", "east", "west"
// 3. 'Point3D' - object with x, y, z (all numbers)
// Then create variables using these types
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 4.3 INTERSECTION TYPES - COMBINING TYPES
// ----------------------------------------------------------------------------
// 🎯 Intersection types combine multiple types into one!
// Use the & symbol. The result must have ALL properties from both types.

// Examples:
type Person = {
  name: string;
  age: number;
};

type Employee = {
  employeeId: number;
  department: string;
};

type EmployeeInfo = Person & Employee;

let worker: EmployeeInfo = {
  name: "Alice",
  age: 30,
  employeeId: 1001,
  department: "Engineering"
  // Must have ALL properties from both types!
};

// Intersection with type aliases:
type Timestamped = {
  createdAt: string;
  updatedAt: string;
};

type BlogPostWithTimestamps = BlogPost & Timestamped;

// 🎮 Practice Prompt: Create two types 'Animal' (name, species) and 'Pet' 
// (ownername, vaccinated). Create an intersection type 'DomesticPet' and
// an object that satisfies it
// YOUR CODE HERE:





// 🎉 WOW! You're crushing it! Advanced types are no match for you! 🔥


// ============================================================================
// 📚 LEVEL 5: OBJECT-ORIENTED PROGRAMMING (Getting Classy!)
// ============================================================================

// ----------------------------------------------------------------------------
// 5.1 CLASSES - BLUEPRINTS FOR OBJECTS
// ----------------------------------------------------------------------------
// 🎯 Classes are templates for creating objects with properties and methods!
// TypeScript adds type safety to JavaScript classes.

// Examples:
class Animal {
  name: string;
  species: string;

  constructor(name: string, species: string) {
    this.name = name;
    this.species = species;
  }

  makeSound(): void {
    console.log(`${this.name} makes a sound!`);
  }

  describe(): string {
    return `${this.name} is a ${this.species}`;
  }
}

let dog = new Animal("Buddy", "Dog");
dog.makeSound();
console.log(dog.describe());

// Access modifiers: public, private, protected
class BankAccount {
  public accountHolder: string;   // Accessible everywhere
  private balance: number;         // Only accessible within class
  protected accountNumber: string; // Accessible in class and subclasses

  constructor(holder: string, initialBalance: number, accNum: string) {
    this.accountHolder = holder;
    this.balance = initialBalance;
    this.accountNumber = accNum;
  }

  public deposit(amount: number): void {
    this.balance += amount;
    console.log(`Deposited $${amount}. New balance: $${this.balance}`);
  }

  public getBalance(): number {
    return this.balance; // Controlled access to private property
  }
}

let account = new BankAccount("Murtada", 1000, "ACC123");
account.deposit(500);
console.log(account.getBalance());
// console.log(account.balance); // ❌ Error! Private property

// Shorthand constructor (property declaration in constructor):
class PersonClass {
  constructor(
    public firstName: string,
    public lastName: string,
    private age: number
  ) {}

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

// 🎮 Practice Prompt: Create a 'Car' class with properties brand, model, and
// private property mileage. Add methods drive(miles) to increase mileage,
// and getMileage() to get the current mileage
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 5.2 INHERITANCE - EXTENDING CLASSES
// ----------------------------------------------------------------------------
// 🎯 Classes can inherit from other classes using 'extends'!
// Child classes get all properties/methods from parent, plus their own.

// Examples:
class Vehicle {
  constructor(public brand: string, public year: number) {}

  describe(): string {
    return `${this.year} ${this.brand}`;
  }
}

class ElectricCar extends Vehicle {
  constructor(
    brand: string,
    year: number,
    public batteryCapacity: number
  ) {
    super(brand, year); // Call parent constructor
  }

  // Override parent method:
  describe(): string {
    return `${super.describe()} - Electric with ${this.batteryCapacity}kWh battery`;
  }

  charge(): void {
    console.log("Charging the battery...");
  }
}

let tesla = new ElectricCar("Tesla", 2024, 100);
console.log(tesla.describe());
tesla.charge();

// 🎮 Practice Prompt: Create a 'Shape' base class with a name property.
// Then create 'Circle' and 'Rectangle' classes that extend Shape.
// Circle should have radius, Rectangle should have width and height.
// Both should have a calculateArea() method
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 5.3 ABSTRACT CLASSES - TEMPLATES FOR SUBCLASSES
// ----------------------------------------------------------------------------
// 🎯 Abstract classes can't be instantiated directly - only extended!
// They define a contract that subclasses must implement.
//
// Use 'abstract' keyword for class and methods.

// Examples:
abstract class DatabaseConnection {
  constructor(public connectionString: string) {}

  // Abstract method - subclasses MUST implement this
  abstract connect(): void;
  abstract disconnect(): void;

  // Regular method - shared by all subclasses
  logStatus(message: string): void {
    console.log(`[DB] ${message}`);
  }
}

class MySQLConnection extends DatabaseConnection {
  connect(): void {
    this.logStatus(`Connecting to MySQL: ${this.connectionString}`);
  }

  disconnect(): void {
    this.logStatus("Disconnecting from MySQL");
  }
}

class PostgreSQLConnection extends DatabaseConnection {
  connect(): void {
    this.logStatus(`Connecting to PostgreSQL: ${this.connectionString}`);
  }

  disconnect(): void {
    this.logStatus("Disconnecting from PostgreSQL");
  }
}

// let db = new DatabaseConnection(""); // ❌ Error! Can't instantiate abstract class
let mysql = new MySQLConnection("mysql://localhost:3306");
mysql.connect();

// 🎮 Practice Prompt: Create an abstract class 'PaymentMethod' with abstract
// method processPayment(amount: number). Create two subclasses: 'CreditCard'
// and 'PayPal', each implementing processPayment differently
// YOUR CODE HERE:





// 🎉 INCREDIBLE! You're an OOP master now! 🏆


// ============================================================================
// 📚 LEVEL 6: GENERICS - THE ULTIMATE POWER (Expert Territory!)
// ============================================================================

// ----------------------------------------------------------------------------
// 6.1 GENERIC FUNCTIONS - REUSABLE FOR ANY TYPE
// ----------------------------------------------------------------------------
// 🎯 Generics allow you to write code that works with ANY type!
// Use <T> (T is conventional, but can be any name) as a placeholder.
//
// This is powerful - you get type safety without repeating code!

// Examples:
function identity<T>(arg: T): T {
  return arg; // Returns same type as input
}

let num = identity<number>(42);           // T is number
let str = identity<string>("hello");      // T is string
let bool = identity<boolean>(true);       // T is boolean
// TypeScript can also infer: identity(42) works too!

function getFirst<T>(array: T[]): T | undefined {
  return array[0];
}

let firstNumber = getFirst<number>([1, 2, 3]); // number | undefined
let first_Name = getFirst<string>(["Alice", "Bob"]); // string | undefined

// Generic function with multiple type parameters:
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

let p1 = pair<string, number>("age", 25);     // [string, number]
let p2 = pair<boolean, string>(true, "yes");  // [boolean, string]

// 🎮 Practice Prompt: Create a generic function 'wrapInArray' that takes
// a value of any type and returns an array containing just that value.
// Test it with different types (number, string, boolean)
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 6.2 GENERIC INTERFACES - FLEXIBLE STRUCTURES
// ----------------------------------------------------------------------------
// 🎯 Interfaces can be generic too! Create reusable data structures.

// Examples:
interface Box<T> {
  value: T;
}

let numberBox: Box<number> = { value: 42 };
let stringBox: Box<string> = { value: "hello" };
let boolBox: Box<boolean> = { value: true };

// Generic interface with methods:
interface Repository<T> {
  items: T[];
  add(item: T): void;
  getById(id: number): T | undefined;
}

class UserRepository implements Repository<User> {
  items: User[] = [];

  add(user: User): void {
    this.items.push(user);
  }

  getById(id: number): User | undefined {
    return this.items.find(user => user.id === id);
  }
}

// Response wrapper pattern (common in APIs):
interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

let userResponse: ApiResponse<User> = {
  success: true,
  data: { id: 1, username: "murtada", email: "m@ex.com", isActive: true }
};

let errorResponse: ApiResponse<null> = {
  success: false,
  data: null,
  error: "User not found"
};

// 🎮 Practice Prompt: Create a generic interface 'Pair' with properties
// first and second (both of type T). Create instances with different types
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 6.3 GENERIC CLASSES - THE PINNACLE OF REUSABILITY
// ----------------------------------------------------------------------------
// 🎯 Classes can be generic! Build data structures that work with any type.

// Examples:
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }
}

let numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
numberStack.push(3);
console.log(numberStack.pop()); // 3

let stringStack = new Stack<string>();
stringStack.push("first");
stringStack.push("second");
console.log(stringStack.peek()); // "second"

// Generic class with constraints:
class Collection<T extends { id: number }> {
  private items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  findById(id: number): T | undefined {
    return this.items.find(item => item.id === id);
  }
}

// T must have an 'id' property:
let userCollection = new Collection<User>();
// let stringCollection = new Collection<string>(); // ❌ Error! string doesn't have 'id'

// 🎮 Practice Prompt: Create a generic class 'Queue' with methods:
// - enqueue(item: T): void - add to end
// - dequeue(): T | undefined - remove from front
// - peek(): T | undefined - see front without removing
// Test it with numbers and strings
// YOUR CODE HERE:





// ----------------------------------------------------------------------------
// 6.4 GENERIC CONSTRAINTS - CONTROLLING TYPE PARAMETERS
// ----------------------------------------------------------------------------
// 🎯 Sometimes you need generics with specific capabilities!
// Use 'extends' to constrain what types can be used.

// Examples:
// T must have a length property:
function logLength<T extends { length: number }>(item: T): void {
  console.log(`Length: ${item.length}`);
}

logLength("hello");        // ✅ strings have length
logLength([1, 2, 3]);     // ✅ arrays have length
// logLength(42);         // ❌ Error! numbers don't have length

// T must extend a specific type:
interface Identifiable {
  id: number;
}

function printIds<T extends Identifiable>(obj: T): void {
  console.log(`ID: ${obj.id}`);
}

printIds({ id: 1, name: "Alice" }); // ✅ has id property
// printIds({ name: "Bob" });       // ❌ Error! no id property

// Multiple constraints using &:
interface Nameable {
  name: string;
}

function describe<T extends Identifiable & Nameable>(item: T): string {
  return `${item.name} (ID: ${item.id})`;
}

// Practice Prompt: Create a function 'compareLength' that takes two
// parameters, both must have a 'length' property. Return which one is longer.
// Use a generic constraint!
// YOUR CODE HERE:






// ============================================================================
// CONGRATULATIONS, TYPESCRIPT DEVELOPER!
// ============================================================================
// 
// You've completed the TypeScript Mastery Journey! 
// 
// You now know:
// - Variables, types, and type inference
// - Arrays and objects
// - Interfaces and type aliases  
// - Functions with full type safety
// - Union and intersection types
// - Classes, inheritance, and OOP
// - Abstract classes
// - Generics - the ultimate superpower!
//
// You're no longer a beginner - you're a TypeScript developer!
//
// ============================================================================
// YOUR NEXT STEPS
// ============================================================================
//
// IMMEDIATE (Week 1-2):
// 1. Build a real project - todo app, expense tracker, or simple game
// 2. Learn tsconfig.json configuration options
// 3. Master utility types (Partial, Pick, Omit, Record, etc.)
//
// INTERMEDIATE (Month 1-2):
// 4. Study async/await with TypeScript types
// 5. Learn type guards and narrowing techniques
// 6. Work with external typed libraries (@types packages)
// 7. Understand modules and declaration files (.d.ts)
//
// ADVANCED (Month 2-3):
// 8. Choose a framework: React, Node/Express, Vue, or Angular
// 9. Learn advanced patterns: Builder, Factory, Dependency Injection
// 10. Explore decorators (experimental feature)
// 11. Write type-safe tests with Jest
//
// CAREER-FOCUSED:
// 12. Build 3-5 portfolio projects
// 13. Contribute to open source TypeScript projects
// 14. Practice coding interviews with TypeScript
//
// Remember: The best way to solidify your learning is by building.
// Start a project today!
// 
// Keep coding, keep learning, and most importantly - have fun!
// ============================================================================


// ============================================================================
// QUICK REFERENCE GUIDE
// ============================================================================
// Keep this section handy for quick lookups while you code!
//
// BASIC TYPES
// -----------
// string, number, boolean, any, unknown, void, never
// null, undefined, symbol, bigint
//
// ARRAY TYPES
// -----------
// number[]  or  Array<number>
// string[]  or  Array<string>
// (string | number)[]  // Union array
//
// OBJECT TYPES
// ------------
// interface Person { name: string; age: number; }
// type Point = { x: number; y: number; }
//
// OPTIONAL & READONLY
// -------------------
// property?: type         // Optional
// readonly property: type // Cannot be reassigned
//
// FUNCTION TYPES
// --------------
// function name(param: type): returnType { }
// const name = (param: type): returnType => { }
// (param: type) => returnType  // Function type signature
//
// UNION TYPES
// -----------
// let value: string | number;
// type Status = "active" | "inactive" | "pending";  // Literal union
//
// INTERSECTION TYPES
// ------------------
// type Combined = TypeA & TypeB;  // Must have all properties
//
// TYPE ALIASES
// ------------
// type ID = string | number;
// type UserRole = "admin" | "user" | "guest";
//
// GENERICS
// --------
// function identity<T>(arg: T): T { return arg; }
// class Box<T> { value: T; }
// interface Response<T> { data: T; success: boolean; }
//
// GENERIC CONSTRAINTS
// -------------------
// function fn<T extends SomeType>(arg: T) { }
// <T extends { length: number }>  // Must have length
//
// CLASS SYNTAX
// ------------
// class Name {
//   public prop: type;      // Accessible everywhere
//   private prop: type;     // Only in this class
//   protected prop: type;   // This class and subclasses
//   readonly prop: type;    // Cannot be changed
//   
//   constructor(public name: string) {}  // Shorthand
//   
//   method(): returnType { }
// }
//
// INHERITANCE
// -----------
// class Child extends Parent {
//   constructor() { super(); }  // Call parent constructor
//   method(): type { }          // Override parent method
// }
//
// ABSTRACT CLASSES
// ----------------
// abstract class Base {
//   abstract method(): void;  // Subclasses must implement
//   shared() { }              // Shared implementation
// }
//
// TYPE ASSERTIONS
// ---------------
// let value = someValue as SomeType;
// let value = <SomeType>someValue;  // Alternative syntax
//
// TYPE GUARDS
// -----------
// typeof value === "string"
// value instanceof ClassName
// "property" in object
//
// UTILITY TYPES (Advanced - explore after this guide)
// -------------
// Partial<T>      // All properties optional
// Required<T>     // All properties required
// Readonly<T>     // All properties readonly
// Pick<T, K>      // Select specific properties
// Omit<T, K>      // Exclude specific properties
// Record<K, V>    // Object with keys K and values V
// Exclude<T, U>   // Remove types from union
// Extract<T, U>   // Extract types from union
// NonNullable<T>  // Remove null/undefined
// ReturnType<T>   // Get function return type
// Parameters<T>   // Get function parameter types
//
// COMMON COMMANDS
// ---------------
// tsc file.ts              // Compile single file
// tsc                      // Compile all files (with tsconfig.json)
// tsc --watch              // Watch mode - auto recompile
// tsc --init               // Create tsconfig.json
// node file.js             // Run compiled JavaScript
// tsc file.ts && node file.js  // Compile and run
//
// ============================================================================
// CONGRATULATIONS AGAIN!
// ============================================================================
// You have everything you need to build TypeScript applications.
// Now go build something amazing!
// ============================================================================