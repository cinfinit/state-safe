import { guard } from "../src/guard.js"

const user = {
  name: "Alex",
  profile: {
    age: 17,
    email: "alex@example.com"
  }
}

guard(user, {
  name: "string",
  profile: {
    age: "number",
    email: "string"
  }
})

console.log("Nested validation passed!")
