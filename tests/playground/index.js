import { Client } from '../../switcher-client.js';
import { sleep } from '../helper/utils.js';
import { monitorRun } from './util.js';

const SWITCHER_KEY = 'CLIENT_JS_FEATURE';
const apiKey = process.env.SWITCHER_API_KEY;
const url = process.env.SWITCHER_URL;
const domain = 'Switcher API';
const component = 'switcher-client-js';
const environment = 'default';
const snapshotLocation = './tests/playground/snapshot/';

/**
 * Playground environment for showcasing the API.
 *
 * Run `npm run play -- --list` to see available use cases, and
 * `npm run play -- -u <use_case> [--once | --loop]` to run one.
 */
async function setupSwitcher(local) {
    Client.buildContext({ url, apiKey, domain, component, environment }, { snapshotLocation, local, logger: true });
    await Client.loadSnapshot({ watchSnapshot: false, fetchRemote: local })
        .then(version => console.log('Snapshot loaded - version:', version))
        .catch(() => console.log('Failed to load Snapshot'));
}

/**
 * This code snippet is a minimal example of how to configure and use switcher-client-js locally.
 * No remote API account is required.
 *
 * Snapshot is loaded from file at tests/playground/snapshot/local.json
 */
async function ucLocal(once = false) {
    Client.buildContext({
        domain: 'Local Playground',
        environment: 'local'
    }, {
        snapshotLocation: './tests/playground/snapshot/',
        local: true
    });

    await Client.loadSnapshot()
        .then(version => console.log('Snapshot loaded - version:', version))
        .catch(() => console.log('Failed to load Snapshot'));

    const switcher = Client.getSwitcher(SWITCHER_KEY)
        .detail();

    await monitorRun(switcher, { once });
}
ucLocal.description = 'Check Switcher using a local snapshot file';

// Requires remote API
async function ucSimpleApiCall(once = false) {
    await setupSwitcher(false);

    await Client.checkSwitchers([SWITCHER_KEY])
        .then(() => console.log('Switcher checked'))
        .catch(error => console.log(error));

    const switcher = Client.getSwitcher(SWITCHER_KEY)
        .detail();

    await monitorRun(switcher, { once });
}
ucSimpleApiCall.description = 'Check Switcher using remote API';

// Does not require remote API
async function ucSimpleApiCallLocal(once = false) {
    await setupSwitcher(true);

    await Client.checkSwitchers([SWITCHER_KEY])
        .then(() => console.log('Switcher checked'))
        .catch(error => console.log(error));

    const switcher = Client.getSwitcher(SWITCHER_KEY)
        .detail();

    await monitorRun(switcher, { once });
}
ucSimpleApiCallLocal.description = 'Check Switcher using a local snapshot loaded from remote API';

// Requires remote API
async function ucThrottledApiCall(once = false) {
    await setupSwitcher(false);

    await Client.checkSwitchers([SWITCHER_KEY]);
    Client.subscribeNotifyError((error) => console.log(error));

    const switcher = Client.getSwitcher(SWITCHER_KEY)
        .detail();
    switcher.throttle(5000);

    await monitorRun(switcher, { once });
}
ucThrottledApiCall.description = 'Check Switcher using remote API with throttle';

// Requires remote API
async function ucSnapshotUpdate(once = false) {
    await setupSwitcher(false);
    await sleep(2000);

    console.log('checkSnapshot:', await Client.checkSnapshot());
}
ucSnapshotUpdate.description = 'Check if a snapshot update is available';

// Does not require remote API
async function ucAsyncCall(once = false) {
    await setupSwitcher(true);
    const switcher = Client.getSwitcher(SWITCHER_KEY);

    console.log('Sync:', await switcher.isItOnBool(true));

    switcher.isItOnBool(true)
        .then(res => console.log('Promise result:', res))
        .catch(error => console.log(error));
}
ucAsyncCall.description = 'Demonstrate sync and async isItOnBool usage';

// Does not require remote API
async function ucBypasser(once = false) {
    await setupSwitcher(true);
    const switcher = Client.getSwitcher(SWITCHER_KEY);

    let result = await switcher.isItOn();
    console.log(result);

    Client.assume(SWITCHER_KEY).true();
    result = await switcher.isItOn();
    console.log(result);

    Client.forget(SWITCHER_KEY);
    result = await switcher.isItOn();
    console.log(result);

    Client.unloadSnapshot();
}
ucBypasser.description = 'Demonstrate Client.assume/forget bypasser usage';

// Requires remote API
async function ucWatchSnapshot(once = false) {
    Client.buildContext({ url, apiKey, domain, component, environment }, { snapshotLocation, local: true, logger: true });
    await Client.loadSnapshot({ fetchRemote: true })
        .then(() => console.log('Snapshot loaded'))
        .catch(() => console.log('Failed to load Snapshot'));

    Client.watchSnapshot({
        success: () => console.log('In-memory snapshot updated'),
        reject: (err) => console.log(err)
    });

    const switcher = Client.getSwitcher(SWITCHER_KEY)
        .detail()
        .throttle(1000);

    await monitorRun(switcher, { once });
}
ucWatchSnapshot.description = 'Watch snapshot file for changes while polling remotely';

// Does not require remote API
async function ucWatchSnapshotContextOptions(once = false) {
    Client.buildContext({ domain, environment }, {
        snapshotLocation,
        snapshotWatcher: true,
        local: true,
        logger: true
    });

    await Client.loadSnapshot();

    const switcher = Client.getSwitcher(SWITCHER_KEY)
        .detail();

    await monitorRun(switcher, { once });
}
ucWatchSnapshotContextOptions.description = 'Watch snapshot file for changes configured via context options';

// Requires remote API
async function ucSnapshotAutoUpdate(once = false) {
    Client.buildContext({ url, apiKey, domain, component, environment },
        { local: true, logger: true });

    await Client.loadSnapshot({ watchSnapshot: false, fetchRemote: true });
    const switcher = Client.getSwitcher(SWITCHER_KEY);

    Client.scheduleSnapshotAutoUpdate(1, {
        success: (updated) => console.log('In-memory snapshot updated', updated),
        reject: (err) => console.log(err)
    });

    while (true) {
        const time = Date.now();
        await switcher.checkValue('user_1').isItOn();
        console.clear();
        console.log(JSON.stringify(Client.getLogger(SWITCHER_KEY)), `executed in ${Date.now() - time}ms`);

        if (once) {
            return;
        }

        await sleep(2000);
    }
}
ucSnapshotAutoUpdate.description = 'Auto update snapshot in the background while polling';

// Use cases are discovered from this registry - add new ones here.
function getUseCases() {
    return {
        ucLocal,
        ucSimpleApiCall,
        ucSimpleApiCallLocal,
        ucThrottledApiCall,
        ucSnapshotUpdate,
        ucAsyncCall,
        ucBypasser,
        ucWatchSnapshot,
        ucWatchSnapshotContextOptions,
        ucSnapshotAutoUpdate
    };
}

// Use cases that run to completion by default; the others keep running until interrupted.
const ONCE_BY_DEFAULT = new Set();

function parseArgs(argv) {
    const opts = { useCase: undefined, list: false, once: false, loop: false };

    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        switch (arg) {
            case '-u':
            case '--use-case':
                opts.useCase = argv[++i];
                break;
            case '--list':
                opts.list = true;
                break;
            case '--once':
                opts.once = true;
                break;
            case '--loop':
                opts.loop = true;
                break;
            default:
                throw new Error(`Unknown argument: ${arg}`);
        }
    }

    if (opts.once && opts.loop) {
        throw new Error('--once and --loop are mutually exclusive');
    }

    return opts;
}

async function main() {
    const useCases = getUseCases();

    let opts;
    try {
        opts = parseArgs(process.argv.slice(2));
    } catch (err) {
        console.error(err.message);
        process.exitCode = 1;
        return;
    }

    if (opts.list) {
        for (const [name, fn] of Object.entries(useCases)) {
            console.log(`${name}: ${fn.description ?? ''}`);
        }
        return;
    }

    if (!opts.useCase) {
        console.error('-u/--use-case is required (use --list to see the options)');
        process.exitCode = 1;
        return;
    }

    const useCase = useCases[opts.useCase];
    if (!useCase) {
        console.error(`Unknown use case: ${opts.useCase} (use --list to see the options)`);
        process.exitCode = 1;
        return;
    }

    const once = opts.once || (!opts.loop && ONCE_BY_DEFAULT.has(opts.useCase));

    process.on('SIGINT', () => {
        console.log('\nStopping...');
        process.exit(0);
    });

    await useCase(once);

    if (!once) {
        await new Promise(() => { /* keep the process alive until SIGINT */ });
    }
}

await main();
