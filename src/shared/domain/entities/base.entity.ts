export abstract class BaseEntity {
  constructor(
    public readonly id: string,
    public readonly createdAt: Date,
    public updatedAt: Date,
  ) {}

  touch() {
    this.updatedAt = new Date();
  }
}
