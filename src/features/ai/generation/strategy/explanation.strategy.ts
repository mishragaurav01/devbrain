import { IGenerationStrategy } from './generation-strategy.interface';
import { GenerationType } from '../types';
import {
  Prompt,
  PromptBuilder,
  SystemPromptBuilder,
  UserPromptBuilder,
  BaseTemplate,
} from '../../prompt';

export class ExplanationStrategy implements IGenerationStrategy {
  private readonly SYSTEM_BASE =
    'You are a highly capable AI assistant specializing in clear, concise explanations.';
  private readonly USER_TEMPLATE =
    'Please explain the following concept or problem in detail based on this given context:\n\n{{contextData}}';

  supports(type: GenerationType): boolean {
    return type === GenerationType.EXPLANATION;
  }

  buildPrompt(context: Record<string, unknown>): Prompt {
    const systemPrompt = SystemPromptBuilder.create().addInstruction(this.SYSTEM_BASE).build();

    const stringifiedContext = JSON.stringify(context, null, 2);

    // Explicitly mapping arbitrary context into generic prompt blocks utilizing generic templates securely.
    const userMessage = BaseTemplate.render(this.USER_TEMPLATE, {
      contextData: stringifiedContext,
    });

    const userPrompt = UserPromptBuilder.create().addContext(userMessage).build();

    return PromptBuilder.create()
      .withSystemPrompt(systemPrompt)
      .withUserPrompt(userPrompt)
      .withMetadata({ feature: 'explanation-generation' })
      .build();
  }
}
