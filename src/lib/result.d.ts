export class SwitcherResult {
  constructor(result?: boolean, reason?: string, metadata?: object);

  static create(result?: boolean, reason?: string, metadata?: object): SwitcherResult;
  static enabled(reason?: string, metadata?: object): SwitcherResult;
  static disabled(reason?: string, metadata?: object): SwitcherResult;

  toJSON(): {
    result: boolean;
    reason: string | undefined;
    metadata: object | undefined;
  };

  get result(): boolean;
  get reason(): string | undefined;
  get metadata(): object | undefined;
}
