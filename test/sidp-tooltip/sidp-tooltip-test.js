import {html} from "lit/static-html.js";
import {expect, fixture} from "@open-wc/testing";
import {SidpTooltip} from "../../src/components/sidp-tooltip/sidp-tooltip.js";

suite('sidp-tooltip', () => {

    test('est défini', async () => {
        const tooltip = await fixture(html`
            <sidp-tooltip text="Test"></sidp-tooltip>
        `);
        expect(tooltip).to.be.instanceOf(SidpTooltip);
    });

    test('est accessible', async () => {
        const tooltip = await fixture(html`
            <sidp-tooltip text="Test"></sidp-tooltip>
        `);
        await expect(tooltip).to.be.accessible();
    });

});
