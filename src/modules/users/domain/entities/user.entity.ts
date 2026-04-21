export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export class User {
  constructor(
    public readonly id: string,
    public email: string,
    public password: string,
    public firstName: string | null,
    public lastName: string | null,
    public role: Role,
    public refreshToken: string | null,
    public createdAt: Date,
    public updatedAt: Date,
  ) {}
}
