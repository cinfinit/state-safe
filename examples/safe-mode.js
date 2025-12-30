import { guard } from "../src/guard.js"

const user = {
  name: "Alex",
  age: "17" // wrong type
}

const result = guard.safe(user, {
  name: "string",
  age: "number"
})

if (!result.success) {
  console.log("Errors found:")
  console.log("Number of errors:", result);
  console.log(result.errors)
} else {
  console.log("Safe validation passed!")
}
