import {expect, fixture, oneEvent} from '@open-wc/testing';
import {html} from 'lit/static-html.js';
import '../../src/components/sidp-combobox/sidp-combobox.js';
import {SidpComboboxOption} from '../../src/components/sidp-combobox/sidp-combobox-option.js';

suite('sidp-combobox-option', () => {

    test('est défini', async () => {
        const comboboxOption = await fixture(html`
            <sidp-combobox-option value="value1">Value 1</sidp-combobox-option>
        `);
        expect(comboboxOption).to.be.instanceOf(SidpComboboxOption);
    });

    test('est accessible', async () => {
        const comboboxOption = await fixture(html`
            <sidp-combobox-option value="value1">Value 1</sidp-combobox-option>
        `);
        await expect(comboboxOption).to.be.accessible();
    });

    test('peut être sélectionné par défaut', async () => {
        const comboboxOption = await fixture(html`
            <sidp-combobox-option value="value1" selected>Value 1</sidp-combobox-option>
        `);
        await expect(comboboxOption.selected).to.be.true;
    });

    test('devient active au survol de la souris', async () => {
        const testDom = await fixture(html`
            <sidp-combobox>
                <sidp-combobox-option value="value1">Value 1</sidp-combobox-option>
            </sidp-combobox>
        `);
        const sidpComboboxOption = testDom.querySelector('sidp-combobox-option');
        setTimeout(() => {
            const event = new MouseEvent('mouseover', {bubbles: true, composed: true});
            sidpComboboxOption.dispatchEvent(event);
        });
        await oneEvent(sidpComboboxOption, 'mouseover');
        expect(sidpComboboxOption.active).to.be.true;
    });
});
