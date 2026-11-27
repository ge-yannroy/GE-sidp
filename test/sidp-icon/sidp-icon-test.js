import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpIcon} from "../../src/components/sidp-icon/sidp-icon.js";

suite('sidp-icon', () => {

    test('est défini', async () => {
        const el = await fixture(html`
            <sidp-icon>settings</sidp-icon>
        `);
        expect(el).to.be.instanceOf(SidpIcon);
    });

    test('est accessible', async () => {
        const icon = await fixture(html`
            <sidp-icon>settings</sidp-icon>
        `);
        await expect(icon).to.be.accessible();
    });
});
