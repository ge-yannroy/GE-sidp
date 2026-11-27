import {elementUpdated, expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpSnackbar} from "../../src/components/sidp-snackbar/sidp-snackbar.js";

suite('sidp-snackbar', () => {

    test('est défini', async () => {
        const sidpSnackbar = await fixture(html`
            <sidp-snackbar labelText="default"></sidp-snackbar>
        `);
        expect(sidpSnackbar).to.be.instanceOf(SidpSnackbar);
    });

    test('est accessible', async () => {
        const sidpSnackbar = await fixture(html`
            <sidp-snackbar labelText="default"></sidp-snackbar>
        `);
        await expect(sidpSnackbar).to.be.accessible();
    });

    test('s\'affiche', async () => {
        const testDom = await fixture(html`
            <div>
                <sidp-button>Open snackbar</sidp-button>
                <sidp-snackbar labelText="This is a default snackbar."></sidp-snackbar>
            </div>
        `);
        const button = testDom.querySelector('sidp-button');
        const sidpSnackbar = testDom.querySelector('sidp-snackbar');
        button.addEventListener('click', () => {
            sidpSnackbar.open = true;
        });
        await button.click();
        await elementUpdated(sidpSnackbar.shadowRoot.querySelector('mwc-snackbar'));
        // on déclare la variable après que l'élément ait été updated
        // sinon on ne verra pas l'attribut
        const snackbar = sidpSnackbar.shadowRoot.querySelector('mwc-snackbar');
        expect(snackbar).to.have.attr('open');
    });
});
