const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.resolve(__dirname, './index.html'), 'utf8');

describe('transferEmail function', () => {
    let dom;
    let window;
    let document;

    beforeEach(() => {
        // Create a new JSDOM instance with script execution enabled
        dom = new JSDOM(html, { runScripts: 'dangerously' });
        window = dom.window;
        document = window.document;

        // Mock openModal on the window object
        window.openModal = jest.fn();
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('should call checkValidity on the heroEmail input', () => {
        const emailInput = document.getElementById('heroEmail');
        const checkValiditySpy = jest.spyOn(emailInput, 'checkValidity');
        // Prevent console error about reportValidity not being fully implemented or to avoid UI side effects
        const reportValiditySpy = jest.spyOn(emailInput, 'reportValidity').mockImplementation(() => {});

        window.transferEmail();

        expect(checkValiditySpy).toHaveBeenCalled();
    });

    it('should call reportValidity and return early if email is invalid', () => {
        const emailInput = document.getElementById('heroEmail');
        emailInput.value = 'invalid-email'; // Fails regex pattern

        const checkValiditySpy = jest.spyOn(emailInput, 'checkValidity').mockReturnValue(false);
        const reportValiditySpy = jest.spyOn(emailInput, 'reportValidity').mockImplementation(() => {});

        window.transferEmail();

        expect(checkValiditySpy).toHaveBeenCalled();
        expect(reportValiditySpy).toHaveBeenCalled();
        expect(window.openModal).not.toHaveBeenCalled();
    });

    it('should call openModal with the email value if email is valid', () => {
        const emailInput = document.getElementById('heroEmail');
        emailInput.value = 'valid@example.com';

        const checkValiditySpy = jest.spyOn(emailInput, 'checkValidity').mockReturnValue(true);
        const reportValiditySpy = jest.spyOn(emailInput, 'reportValidity').mockImplementation(() => {});

        window.transferEmail();

        expect(checkValiditySpy).toHaveBeenCalled();
        expect(reportValiditySpy).not.toHaveBeenCalled();
        expect(window.openModal).toHaveBeenCalledWith('valid@example.com');
    });
});
