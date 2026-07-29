import { IGenerationStrategy } from './generation-strategy.interface';
import { GenerationType } from '../types';
import {
  Prompt,
  PromptBuilder,
  SystemPromptBuilder,
  UserPromptBuilder,
  BaseTemplate,
} from '../../prompt';

export class SummaryStrategy implements IGenerationStrategy {
  private readonly SYSTEM_BASE =
    'You are an analytical engine. Distill inputs into brief, comprehensive summaries.';
  private readonly USER_TEMPLATE =
    'Produce a short summary wrapping up the key insights from the following details:\n\n{{contextData}}';

  supports(type: GenerationType): boolean {
    return type === GenerationType.SUMMARY;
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
      .withMetadata({ feature: 'summary-generation' })
      .build();
  }
}
