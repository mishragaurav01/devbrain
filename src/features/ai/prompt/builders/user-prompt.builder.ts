export class UserPromptBuilder {
  private constructor(private readonly components: string[] = []) {}

  static create(): UserPromptBuilder {
    return new UserPromptBuilder();
  }

  /**
   * Appends context or payload content immutably.
   */
  addContext(context: string): UserPromptBuilder {
    return new UserPromptBuilder([...this.components, context]);
  }

  /**
   * Translates distinct chunks into a unified string.
   */
  build(): string {
    return this.components.join('\n\n');
  }
}
