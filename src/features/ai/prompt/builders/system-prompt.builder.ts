export class SystemPromptBuilder {
  private constructor(private readonly instructions: string[] = []) {}

  static create(): SystemPromptBuilder {
    return new SystemPromptBuilder();
  }

  /**
   * Adds an instruction block immutably.
   */
  addInstruction(instruction: string): SystemPromptBuilder {
    return new SystemPromptBuilder([...this.instructions, instruction]);
  }

  /**
   * Composes the final text block natively separating rules neatly.
   */
  build(): string {
    return this.instructions.join('\n\n');
  }
}
