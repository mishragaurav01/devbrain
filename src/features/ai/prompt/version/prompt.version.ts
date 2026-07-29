export const CURRENT_PROMPT_VERSION = '1.0.0';

export class PromptVersion {
  /**
   * Retrieves the current prompt engine format version.
   */
  static getCurrentVersion(): string {
    return CURRENT_PROMPT_VERSION;
  }

  /**
   * Evaluates if a version strictly conforms to expected SemVer formatting.
   */
  static isValid(version: string): boolean {
    return /^\d+\.\d+\.\d+$/.test(version);
  }
}
