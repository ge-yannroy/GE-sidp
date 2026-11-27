import {playwrightLauncher} from '@web/test-runner-playwright';

const mode = process.env.MODE?.trim() || 'dev';
if (!['dev', 'prod'].includes(mode)) {
    throw new Error(`Le MODE doit être "dev" ou "prod", actuellement : "${mode}"`);
}

const browsers = {
    chromium: playwrightLauncher({product: 'chromium'}),
    firefox: playwrightLauncher({product: 'firefox'})
};

export default {
    testsStartTimeout: 100000, // 100 secondes
    browserStartTimeout: 120000, // 120 secondes
    rootDir: '.',
    files: ['./test/**/*-test.js'],
    nodeResolve: {exportConditions: mode === 'dev' ? ['development'] : []},
    preserveSymlinks: true,
    browsers: Object.values(browsers),
    testFramework: {
        config: {
            ui: 'tdd',
            timeout: '60000',
        },
    }
};
