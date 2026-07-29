import { IGenerationStrategy } from './generation-strategy.interface';
import { GenerationType } from '../types';
import {
  Prompt,
  PromptBuilder,
  SystemPromptBuilder,
  UserPromptBuilder,
  BaseTemplate,
} from '../../prompt';

export class HintStrategy implements IGenerationStrategy {
  private readonly SYSTEM_BASE =
    'You are a technical mentor. Your goal is to provide subtle, helpful hints without giving away explicit answers.';
  private readonly USER_TEMPLATE =
    'Analyze the following context and provide a structured hint to guide troubleshooting:\n\n{{contextData}}';

  supports(type: GenerationType): boolean {
    return type === GenerationType.HINT;
  }

  buildPrompt(context: Record<string, unknown>): Prompt {
    const systemPrompt = SystemPromptBuilder.create().addInstruction(this.SYSTEM_BASE).build();

    const stringifiedContext = JSON.stringify(context, null, 2);

    const userMessage = BaseTemplate.render(this.USER_TEMPLATE, {
      contextData: stringifiedContext,
    });

    const userPrompt = UserPromptBuilder.create().addContext(userMessage).build();

    return PromptBuilder.create()
      .withSystemPrompt(systemPrompt)
      .withUserPrompt(userPrompt)
      .withMetadata({ feature: 'hint-generation' })
      .build();
  }
}
