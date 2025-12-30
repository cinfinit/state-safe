import { parseSchema } from "./schema/parseSchema.js"
import { validate } from "./validate.js"
import { StateGuardError } from "./errors/StateGuardError.js"

// Main guard function (throws on error)
export function guard(value, schema) {
  const rules = parseSchema(schema)
  const errors = validate(value, rules)
  if (errors.length) {
    throw new StateGuardError(errors)
  }
  return value
}

    // data: value, // one pattern, one design choice: always return the original value
// Non-throwing safe function
guard.safe = function(value, schema) {
  const rules = parseSchema(schema)
  const errors = validate(value, rules)
  return {
    success: errors.length === 0,
    data: errors.length ? null : value,
    errors
  }
}
