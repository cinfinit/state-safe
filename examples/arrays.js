import { guard } from "../src/guard.js"

const obj = {
  tags: ["js", "node", "esm"]
}

guard(obj, {
  tags: "string[]"
})

console.log("Array validation passed!")
