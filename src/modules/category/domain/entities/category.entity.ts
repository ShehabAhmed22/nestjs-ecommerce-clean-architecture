export class Category {
  constructor(
    public readonly id: string,
    public name: string,
    public slug: string,
    public createdAt: Date,
    public updatedAt: Date,
  ) {}
}
