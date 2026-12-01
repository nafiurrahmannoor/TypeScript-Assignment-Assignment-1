# Typescript Access Modifiers
Access modifiers are keywords used to control the visibility and accessibility of properties and methods within a class. These modifiers allow you to define which parts of a class can be accessed from outside the class and which should remain hidden, facilitating encapsulation and safer code design.   
There are 3 main access modifiers, which are Public, Private, and Protected. There is another special access modifier, which is “Readonly”. Class fields and methods are “Public” by default, meaning accessible from anywhere. “Private” restricts access to inside the class. “Protected” to the class and its derived classes. 

**Public:** The public modifier is the default in typescript and allows properties and methods to be accessible from any part of the code. This means they can be read and modified from outside the class in which they are defined. From the example below, we can understand that both name, and age are accessible from outside the class. 
```
class User {
    constructor(
    public name: string, 
    public age: number,
    ){}
    public showInfo() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
const user = new User("Carlos", 21);
console.log(user.name);
user.showInfo();
```

**Private:**  The private modifier hides a class’s properties and methods, so that they can only be accessed and modified from within the class itself. Private members are not accessible from outside the class or from its derived classes. From the example below, we can understand that name cannot be accessed from outside the User class. 
```
class User {
    constructor(
        private name: string
    ){}
}
const user1 = new User("Charlie");
console.log(user1.name); // Error: name is private
```

**Protected:** The protected modifier allows a member to be accessed within the class where it is defined and within its subclasses. It cannot be accessed directly from outside the class hierarchy.  From the example below, we can tell that the age is accessible inside User and Employee, but not directly through the employee object.
```
class User {
  constructor( 
    protected age: number
  ) {}
}
class Employee extends User {
  public getRetirementAge(): number {
    return this.age + 35;
  }
}
const employee = new Employee(30);
console.log(employee.getRetirementAge()); // 65
// console.log(employee.age); // Error: age is protected
```

**Readonly:** The readonly modifier is different from other access modifiers. It prevents a property from being reassigned after it has been initialized. A readonly property can still be accessed according to its access modifier, but its value cannot be changed after initialization. Here, name is initialized through the constructor and cannot be reassigned afterward. 
```
class User {
  constructor( 
    readonly name: string
  ) {}
}
const user = new User("Charlie");
console.log(user.name);
// user.name = "Carlos"; 
// Error: name is read-only
```

We should use “Public” for class’s open interface, “Private” for internal details, “Protected” for data our subclasses may need, and “Readonly” for values that shouldn’t be reassigned. 
