import { AIHistory } from '../domain';
import { GenerationType } from '../../generation';

export interface IAIHistoryRepository {
  /**
   * Persists a new AI generation audit record natively purely as immutable storage.
   */
  save(data: Omit<AIHistory, 'id' | 'createdAt'>): Promise<AIHistory>;

  /**
   * Resolves a distinct record instance.
   */
  findById(id: string): Promise<AIHistory | null>;

  /**
   * Retrieves the most recent generation sequence structurally securely for a Problem.
   */
  findLatest(problemId: string): Promise<AIHistory | null>;

  /**
   * Resolves all historically generated content globally mapping structurally.
   */
  findByProblem(problemId: string): Promise<AIHistory[]>;

  /**
   * Targets distinct feature mappings dynamically tracking analytics mapping logic cleanly.
   */
  findByGenerationType(problemId: string, type: GenerationType): Promise<AIHistory[]>;

  /**
   * Cleanup operations natively deleting traces for removed boundaries perfectly securely.
   */
  deleteByProblem(problemId: string): Promise<boolean>;
}
