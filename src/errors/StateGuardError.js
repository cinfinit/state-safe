export class StateGuardError extends Error {
  constructor(errors) {
    const message =
      "StateGuardError:\n" +
      errors.map(e => `- ${e.message}`).join("\n")

    super(message)
    this.name = "StateGuardError"
    this.errors = errors
  }
}
