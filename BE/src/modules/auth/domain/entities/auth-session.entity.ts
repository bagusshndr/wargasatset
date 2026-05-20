export class AuthSession {
  constructor(
    public readonly userId: string,
    public readonly token: string,
    public readonly activeAccessId?: string
  ) {}
}
