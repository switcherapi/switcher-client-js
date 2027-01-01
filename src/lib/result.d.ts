/**
 * SwitcherResult represents the result of the criteria evaluation.
 * It represents:
 *
 * - `result`: a boolean indicating if the criteria was met.
 * - `reason`: an optional string providing a reason for the result.
 * - `metadata`: an optional object containing additional metadata about the result.
 */
export class SwitcherResult {
  constructor(result?: boolean, reason?: string, metadata?: object);

  static create(result?: boolean, reason?: string, metadata?: object): SwitcherResult;
  static enabled(reason?: string, metadata?: object): SwitcherResult;
  static disabled(reason?: string, metadata?: object): SwitcherResult;

  /**
   * Returns the object as a JSON representation
   * This method is automatically called when JSON.stringify() is used
   */
  toJSON(): {
    result: boolean;
    reason: string | undefined;
    metadata: object | undefined;
  };

  /**
   * @returns {boolean} - Returns true if the result is successful.
   */
  get result(): boolean;

  /**
   * @returns {string | undefined} - Returns the reason for the result, if any.
   */
  get reason(): string | undefined;

  /**
   * @returns {object | undefined} - Returns additional metadata about the result, if any.
   */
  get metadata(): object | undefined;
}
