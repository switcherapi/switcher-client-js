export class SwitcherResult {
  #result;
  #reason;
  #metadata;

  constructor(result = false, reason = undefined, metadata = undefined) {
    this.#result = result;
    this.#reason = reason;
    this.#metadata = metadata;
  }

  static create(result = false, reason = undefined, metadata = undefined) {
    return new SwitcherResult(result, reason, metadata);
  }

  static enabled(reason = 'Success', metadata = undefined) {
    return new SwitcherResult(true, reason, metadata);
  }

  static disabled(reason = undefined, metadata = undefined) {
    return new SwitcherResult(false, reason, metadata);
  }

  toJSON() {
    return {
      result: this.#result,
      reason: this.#reason,
      metadata: this.#metadata,
    };
  }

  get result() {
    return this.#result;
  }

  get reason() {
    return this.#reason;
  }

  get metadata() {
    return this.#metadata;
  }
}
