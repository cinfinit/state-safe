import { validateType } from "./validators/typeValidator.js"
import { validateArray } from "./validators/arrayValidator.js"
import { getValueAtPath } from "./utils/getValueAtPath.js"

export function validate(value, rules) {
  const errors = []

  for (const rule of rules) {
    const currentValue = getValueAtPath(value, rule.path)

    let result = null

    if (rule.type === "array") {
      result = validateArray(currentValue, rule)
    } else {
      result = validateType(currentValue, rule)
    }

    if (result) errors.push(result)
  }

  return errors
}
