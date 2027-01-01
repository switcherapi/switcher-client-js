import { SwitcherBuilder } from './switcherBuilder.js';

export class SwitcherRequest extends SwitcherBuilder {
  get key() {
    return this._key;
  }

  get input() {
    return this._input;
  }

  get isRelayRestricted() {
    return this._restrictRelay;
  }
}