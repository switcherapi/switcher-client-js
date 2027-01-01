import { StrategiesType } from '../snapshot.js';

export default class Criteria {
  #when;

  constructor(strategy, input) {
    this.#when = new Map();
    this.#when.set(strategy, Array.isArray(input) ? input : [input]);
  }

  and(strategy, input) {
    if (Object.values(StrategiesType).filter((s) => s === strategy).length) {
      this.#when.set(strategy, Array.isArray(input) ? input : [input]);
    }

    return this;
  }

  getWhen() {
    return this.#when;
  }
}
