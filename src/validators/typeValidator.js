export function validateType(value, rule) {
  if (value === undefined || value === null) {
    if (rule.optional) return null

    return {
      path: rule.path,
      expected: rule.type,
      received: "missing",
      message: `"${rule.path}" is required`
    }
  }

  const actualType = Array.isArray(value) ? "array" : typeof value

  if (actualType !== rule.type) {
    return {
      path: rule.path,
      expected: rule.type,
      received: actualType,
      message: `"${rule.path}" should be a ${rule.type}`
    }
  }

  return null
}
