import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpTitle} from "../../src/components/sidp-title/sidp-title.js";

suite('sidp-title', () => {

    test('est défini', async () => {
        const sidpTitle = await fixture(html`
            <sidp-title icon="home">
                Test titre
            </sidp-title>
        `);
        expect(sidpTitle).to.be.instanceOf(SidpTitle);
    });

    test('est accessible', async () => {
        const testDom = await fixture(html`
            <div>
                <sidp-title icon="home">
                    Test titre
                </sidp-title>
            </div>
        `);
        await expect(testDom).to.be.accessible();
    });

});
