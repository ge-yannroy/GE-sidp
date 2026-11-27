import {expect, fixture, oneEvent} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpCheckbox} from "../../src/components/sidp-checkbox/sidp-checkbox.js";

suite('sidp-checkbox', () => {

    test('est défini', async () => {
        const checkbox = await fixture(html`
            <sidp-checkbox label="Label Example"></sidp-checkbox>
        `);
        expect(checkbox).to.be.instanceOf(SidpCheckbox);
    });

    test('est accessible', async () => {
        const checkbox = await fixture(html`
            <sidp-checkbox label="my label"></sidp-checkbox>
        `);
        await expect(checkbox).to.be.accessible();
    });
});
