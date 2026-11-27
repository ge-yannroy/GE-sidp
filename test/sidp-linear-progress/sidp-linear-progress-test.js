import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpLinearProgress} from "../../src/components/sidp-linear-progress/sidp-linear-progress.js";

suite('sidp-linear-progress', () => {

    test('est défini', async () => {
        const linearProgress = await fixture(html`
            <sidp-linear-progress></sidp-linear-progress>
        `);
        expect(linearProgress).to.be.instanceOf(SidpLinearProgress);
    });

    test('est accessible', async () => {
        const linearProgress = await fixture(html`
            <sidp-linear-progress aria-label="My label"></sidp-linear-progress>
        `);
        await expect(linearProgress).to.be.accessible();
    });
});
