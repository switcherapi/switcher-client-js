import { sleep } from '../helper/utils.js';

/**
 * Repeatedly evaluates the switcher, printing the elapsed time and result.
 *
 * Runs a single iteration and returns immediately when `once` is true;
 * otherwise keeps polling every second until the process is interrupted.
 */
export async function monitorRun(switcher, { once = false } = {}) {
    while (true) {
        const start = Date.now();
        const result = await switcher.isItOn();
        const elapsed = Date.now() - start;

        console.log(`- ${elapsed} ms - ${typeof result === 'boolean' ? result : JSON.stringify(result)}`);

        if (once) {
            return;
        }

        await sleep(1000);
    }
}
