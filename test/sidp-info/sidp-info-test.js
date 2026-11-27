import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpInfo} from "../../src/components/sidp-info/sidp-info.js";

suite('sidp-info', () => {

    test('est défini', async () => {
        const sidpInfo = await fixture(html`
            <sidp-info label="libellé">
                Test information
            </sidp-info>
        `);
        expect(sidpInfo).to.be.instanceOf(SidpInfo);
    });

    test('est accessible', async () => {
        const testDom = await fixture(html`
            <div>
                <sidp-info label="libellé">
                    Test information
                </sidp-info>
            </div>
        `);
        await expect(testDom).to.be.accessible();
    });

});
