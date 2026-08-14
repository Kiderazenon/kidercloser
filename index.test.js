const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Main Lead Form Submission', () => {
    let dom;
    let document;
    let window;

    beforeEach(() => {
        // Load the HTML content
        const htmlPath = path.resolve(__dirname, 'index.html');
        const html = fs.readFileSync(htmlPath, 'utf8');

        // Setup JSDOM
        dom = new JSDOM(html, {
            runScripts: 'dangerously',
            url: 'http://localhost/',
            resources: 'usable' // To allow executing inline scripts
        });
        window = dom.window;
        document = window.document;

        // Mock scrollTo as it's used in the script
        window.scrollTo = jest.fn();
    });

    afterEach(() => {
        // Clear mocks
        jest.clearAllMocks();
    });

    it('should handle main form submission error correctly', async () => {
        // Wait for DOM to be ready
        await new Promise(resolve => {
            dom.window.addEventListener('load', resolve);
        });

        const form = document.getElementById('mainLeadForm');
        const btn = form.querySelector('button');

        // Mock global fetch to return a non-ok response
        window.fetch = jest.fn().mockImplementation(() =>
            Promise.resolve({
                ok: false,
                status: 500,
                json: () => Promise.resolve({ error: 'Server error' }),
            })
        );

        // We simulate the submit event natively, but to make sure the script gets called
        // we might need to manually trigger the async function attached to form.onsubmit

        // Ensure onsubmit is attached
        expect(typeof form.onsubmit).toBe('function');

        // Call the onsubmit handler directly passing a mock event
        const preventDefault = jest.fn();
        await form.onsubmit({ preventDefault });

        // Assertions
        expect(preventDefault).toHaveBeenCalled();
        expect(window.fetch).toHaveBeenCalledWith(form.action, expect.any(Object));

        // Check UI state for error
        expect(btn.disabled).toBe(false);
        expect(btn.innerHTML).toBe('Erreur technique. Réessayez.');
    });
});
