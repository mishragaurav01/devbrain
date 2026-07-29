import { ProblemController } from '../features/problem/controller';
import { ProblemService } from '../features/problem/service';
import { ProblemRepository } from '../features/problem/repository';
import { connectDatabase } from '@/lib/database/connection';

class ProblemContainer {
  private static controller: ProblemController;

  static async getController(): Promise<ProblemController> {
    if (!this.controller) {
      await connectDatabase();
      const repository = new ProblemRepository();
      const service = new ProblemService(repository);
      this.controller = new ProblemController(service);
    }
    return this.controller;
  }
}

export const problemContainer = ProblemContainer;
