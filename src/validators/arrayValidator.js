export function validateArray(value, rule) {
  if (value === undefined || value === null) {
    if (rule.optional) return null

    return {
      path: rule.path,
      expected: "array",
      received: "missing",
      message: `"${rule.path}" is required`
    }
  }

  if (!Array.isArray(value)) {
    return {
      path: rule.path,
      expected: "array",
      received: typeof value,
      message: `"${rule.path}" should be an array`
    }
  }

  // 🔹 Validate item types (string[], number[], etc.)
  if (rule.itemType) {
    for (let i = 0; i < value.length; i++) {
      const item = value[i]
      const actualType = typeof item

      if (actualType !== rule.itemType) {
        return {
          path: `${rule.path}[${i}]`,
          expected: rule.itemType,
          received: actualType,
          message: `"${rule.path}[${i}]" should be a ${rule.itemType}`
        }
      }
    }
  }

  return null
}
