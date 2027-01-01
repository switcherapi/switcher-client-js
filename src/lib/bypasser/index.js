import Key from './key.js';
const bypassedKeys = new Array();

export default class Bypasser {

  static assume(key) {
    Bypasser.forget(key);

    const keyBypassed = new Key(key);
    bypassedKeys.push(keyBypassed);
    return keyBypassed;
  }

  static forget(key) {
    const keyStored = this.searchBypassed(key);
    if (keyStored) {
      bypassedKeys.splice(bypassedKeys.indexOf(keyStored), 1);
    }
  }

  static searchBypassed(key) {
    for (const bypassed of bypassedKeys) {
      if (bypassed.getKey() === key) {
        return bypassed;
      }
    }
  }
}