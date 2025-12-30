export function parseSchema(schema, parentPath = "") {
  const rules = []

  for (const key in schema) {
    const value = schema[key]
    const path = parentPath ? `${parentPath}.${key}` : key

    // 🔹 Nested object
    if (typeof value === "object" && value !== null) {
      rules.push(...parseSchema(value, path))
      continue
    }

    if (typeof value !== "string") {
      throw new Error(`Invalid rule at "${path}"`)
    }

    const optional = value.endsWith("?")
    const rawType = optional ? value.slice(0, -1) : value

    // 🔹 Array types (string[], number[], etc.)
    if (rawType.endsWith("[]")) {
      rules.push({
        path,
        type: "array",
        itemType: rawType.slice(0, -2),
        optional
      })
      continue
    }

    // 🔹 Normal primitive
    rules.push({
      path,
      type: rawType,
      optional
    })
  }

  return rules
}
