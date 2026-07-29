/**
 * Simple generic string replacement utility for composing prompts.
 * Remains completely isolated from DevBrain business logic.
 */
export class BaseTemplate {
  static render(template: string, variables: Record<string, string>): string {
    return Object.entries(variables).reduce((acc, [key, value]) => {
      // Replace all occurrences of {{key}} with the value securely.
      return acc.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), value);
    }, template);
  }
}
