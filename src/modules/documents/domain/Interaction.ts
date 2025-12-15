export class Interaction {
  constructor(
    public readonly id: string,
    public readonly question: string,
    public readonly answer: string,
    public readonly documentId: string,
    public readonly createdAt: Date = new Date(),
  ) {}
}
