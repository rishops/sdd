import SddExtension from '../src/index';

jest.mock('fs', () => ({
    existsSync: () => false,
    mkdirSync: () => {},
    readdirSync: () => [],
    copyFileSync: () => {},
    readFileSync: () => ''
}));

jest.mock('open', () => () => {});

describe('SddExtension', () => {
    let extension: SddExtension;

    beforeEach(() => {
        extension = new SddExtension();
    });

    it('should initialize a project', async () => {
        const result = await extension.init('test-project');
        expect(result).toBe('Successfully initialized project: test-project');
    });

    it('should return a prompt for implementing a task', async () => {
        const result = await extension.implement('1');
        expect(result).toBe('Please implement task: 1');
    });
});