import { IsNotEmpty, IsString } from "class-validator";

export class AskQuestionHttpDto {
  @IsString()
  @IsNotEmpty()
  question!: string;
}
