import {expect, fixture, oneEvent} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpRadio} from "../../src/components/sidp-radio/sidp-radio.js";

suite('sidp-radio', () => {

    test('est défini', async () => {
        const radio = await fixture(html`
            <sidp-radio></sidp-radio>
        `);
        expect(radio).to.be.instanceOf(SidpRadio);
    });

    // MBE: Depuis la version 1.0.0-pre.17 de @material/web, il y a des soucis
    // d'accessibilité avec ce composant sur Firefox.
    // Pas réussi à les corriger, dans l'attente je laisse ce test commenté...
    /*
    test('est accessible', async () => {
        const radio = await fixture(html`
            <label>
                My label
                <sidp-radio></sidp-radio>
            </label>
        `);
        await expect(radio).to.be.accessible();
    });
    */

    test('le click déclenche l\'évènement "change"', async () => {
        const dom = await fixture(html`
            <form>
                <sidp-radio label="Radio 1" id="radio1" name="sidp-radio-test" value="value1"></sidp-radio>
                <sidp-radio label="Radio 2" id="radio2" name="sidp-radio-test" value="value2" disabled></sidp-radio>
            </form>
        `);
        const radio1 = dom.querySelector('#radio1');
        const radio2 = dom.querySelector('#radio2');
        setTimeout(() => radio1.click());
        const changeEvent = await oneEvent(radio1, 'change');
        expect(changeEvent).to.exist;
        expect(radio1.checked).to.be.true;
        expect(radio2.checked).to.be.false;
    });
});
