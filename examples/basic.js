import { guard } from "../src/guard.js"

const obj = { name: "Alex", age: 17 }

guard(obj, {
  name: "string",
  age: "number"
})

console.log("Validation passed!")
