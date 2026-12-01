# Understanding TypeScript’s Type Hierarchy
TypeScript has many types, and they all fit into a hierarchy with unknown at the top and never at the bottom, while any bends the rules. These three can be a bit confusing at first, especially since both any and unknown accept every value. The difference lies in how they behave in this hierarchy, which decides which types can be assigned to others. 

**Unknown:** An “Unknown” variable can store any value. However, TypeScript requires a type check before string methods or other specific features can be used. Ex: 
```
const input: unknown = "hello";
// input.toUpperCase(); // Error
if (typeof input === "string") {
  input.toUpperCase(); // Works
}
```
**Any:** An “Any” variable can also store any value. The difference is that it turns off most type checking. It can also be assigned to almost every other type, except “Never”. Ex: 
```
const data: any = 42;
const flag: boolean = data; // No error
data.toUpperCase(); // Crashes when the code runs because Booolean cannot be uppercase
```

**Never:** The “Never” type means there is no possible value. It can be assigned to any type, but only “Never” can be assigned to it. For example, it works for a function that always throws an error. Ex: 
```
function fail(): never {
  throw new Error("Something went wrong");
}
```

## Why Choose Unknown?: 
Data from outside the code, such as an API response, may not look the way it’s expected to. Both “Any” and “Unknown” can hold this data, but they treat it very differently. With “Any”, TypeScript trusts the code completely. A wrong property name or method can go unnoticed until the program runs. With “Unknown”, TypeScript shows an error until the data type has been checked. Ex: 

```
const risky: any = 42;
risky.toUpperCase(); // No error, but crashes when the code runs

const safe: unknown = 42;
// safe.toUpperCase(); // Error

if (typeof safe === "string") {
  safe.toUpperCase(); // Safe to use
}
```

Using “Unknown” may take a few extra lines, but those checks help catch mistakes early. This makes it the better choice when a value’s type isn’t known. “Any” is best saved for special cases. 
