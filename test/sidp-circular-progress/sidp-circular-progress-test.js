import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpCircularProgress} from "../../src/components/sidp-circular-progress/sidp-circular-progress.js";

suite('sidp-circular-progress', () => {

    test('est défini', async () => {
        const el = await fixture(html`
            <sidp-circular-progress></sidp-circular-progress>
        `);
        expect(el).to.be.instanceOf(SidpCircularProgress);
    });

    test('est accessible', async () => {
        const circularProgress = await fixture(html`
            <sidp-circular-progress></sidp-circular-progress>
        `);
        await expect(circularProgress).to.be.accessible();
    });
});
