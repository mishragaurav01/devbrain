import { Prompt, PromptMetadata } from '../templates';
import { PromptVersion } from '../version';

export class PromptBuilder {
  private constructor(
    private readonly systemPromptText: string = '',
    private readonly userPromptText: string = '',
    private readonly metadataData?: PromptMetadata,
    private readonly versionData: string = PromptVersion.getCurrentVersion()
  ) {}

  static create(): PromptBuilder {
    return new PromptBuilder();
  }

  withSystemPrompt(systemPrompt: string): PromptBuilder {
    return new PromptBuilder(
      systemPrompt,
      this.userPromptText,
      this.metadataData,
      this.versionData
    );
  }

  withUserPrompt(userPrompt: string): PromptBuilder {
    return new PromptBuilder(
      this.systemPromptText,
      userPrompt,
      this.metadataData,
      this.versionData
    );
  }

  withMetadata(metadata: PromptMetadata): PromptBuilder {
    return new PromptBuilder(
      this.systemPromptText,
      this.userPromptText,
      metadata,
      this.versionData
    );
  }

  withVersion(version: string): PromptBuilder {
    return new PromptBuilder(
      this.systemPromptText,
      this.userPromptText,
      this.metadataData,
      version
    );
  }

  build(): Prompt {
    // Generate an entirely immutable frozen payload dynamically
    return Object.freeze({
      version: this.versionData,
      systemPrompt: this.systemPromptText,
      userPrompt: this.userPromptText,
      metadata: this.metadataData ? Object.freeze({ ...this.metadataData }) : undefined,
    });
  }
}
