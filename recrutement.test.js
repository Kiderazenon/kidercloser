const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Recrutement Form Submission', () => {
    let document;
    let window;
    let form;
    let button;
    let successMsg;

    beforeEach(() => {
        const htmlPath = path.resolve(__dirname, 'recrutement.html');
        const htmlContent = fs.readFileSync(htmlPath, 'utf-8');

        const dom = new JSDOM(htmlContent, { runScripts: 'dangerously' });
        window = dom.window;
        document = window.document;

        window.fetch = jest.fn();

        form = document.getElementById('recrutementForm');
        button = form.querySelector('button');
        successMsg = document.getElementById('successMsg');
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('should handle ok response correctly', async () => {
        window.fetch.mockResolvedValueOnce({ ok: true });

        const event = new window.Event('submit', { cancelable: true });

        await form.onsubmit(event);

        expect(event.defaultPrevented).toBe(true);

        expect(window.fetch).toHaveBeenCalled();

        expect(form.classList.contains('hidden')).toBe(true);
        expect(successMsg.classList.contains('hidden')).toBe(false);
    });

    it('should handle non-ok response correctly', async () => {
        window.fetch.mockResolvedValueOnce({ ok: false });

        const event = new window.Event('submit', { cancelable: true });

        await form.onsubmit(event);

        expect(event.defaultPrevented).toBe(true);

        expect(window.fetch).toHaveBeenCalled();

        expect(button.disabled).toBe(false);
        expect(button.innerHTML).toBe('Erreur technique. Réessayez.');

        expect(form.classList.contains('hidden')).toBe(false);
    });
});
