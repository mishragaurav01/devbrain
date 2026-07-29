import { CreateProblemDTO, UpdateProblemDTO } from '../dto';
import { Problem } from '../domain/problem.types';
import { ProblemStatus } from '../domain/problem.enums';

export interface IProblemService {
  createProblem(userId: string, data: CreateProblemDTO): Promise<Problem>;
  getProblemById(userId: string, problemId: string): Promise<Problem>;
  getAllProblemsForUser(userId: string): Promise<Problem[]>;
  updateProblem(userId: string, problemId: string, data: UpdateProblemDTO): Promise<Problem>;
  updateProblemStatus(userId: string, problemId: string, status: ProblemStatus): Promise<boolean>;
  deleteProblem(userId: string, problemId: string): Promise<boolean>;
}
