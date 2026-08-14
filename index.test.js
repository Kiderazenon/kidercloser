const fs = require('fs');
const path = require('path');
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
const { JSDOM } = require('jsdom');

describe('Modal Form Error Path', () => {
  let dom;
  let document;
  let window;

  beforeEach((done) => {
    const html = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');

    // We need to polyfill fetch and FormData for JSDOM before running scripts
    const virtualConsole = new (require('jsdom')).VirtualConsole();
    virtualConsole.sendTo(console, { omitJSDOMErrors: true });

    dom = new JSDOM(html, {
      runScripts: 'dangerously',
      resources: 'usable',
      virtualConsole,
      beforeParse(window) {
        window.fetch = jest.fn();
      }
    });

    document = dom.window.document;
    window = dom.window;

    // wait for JSDOM to finish loading (including any inline scripts)
    window.addEventListener('load', () => {
      done();
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should handle fetch failure properly in modal form', async () => {
    // Return a failed response (ok: false)
    window.fetch.mockResolvedValueOnce({
      ok: false
    });

    const modalForm = document.getElementById('modalLeadForm');
    const btn = modalForm.querySelector('button[type="submit"]');

    // Trigger the submit organically
    const event = new dom.window.Event('submit', { bubbles: true, cancelable: true });
    modalForm.dispatchEvent(event);

    // Wait for the promises in the async submit handler to resolve
    // Since we dispatch an event, it's not returning a promise. We have to wait for the microtask queue to drain.
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(window.fetch).toHaveBeenCalled();
    expect(btn.disabled).toBe(false);
    expect(btn.innerHTML).toBe('Erreur. Réessayez.');
  });
});
