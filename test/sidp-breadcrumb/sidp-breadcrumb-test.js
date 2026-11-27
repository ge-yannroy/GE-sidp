import {elementUpdated, expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpBreadcrumb} from "../../src/components/sidp-breadcrumb/sidp-breadcrumb.js";

suite('sidp-breadcrumb', () => {

    test('est défini', async () => {
        const sidpBreadcrumb = await fixture(html`
            <sidp-breadcrumb>
                <sidp-breadcrumb-item>test</sidp-breadcrumb-item>
            </sidp-breadcrumb>
        `);
        expect(sidpBreadcrumb).to.be.instanceOf(SidpBreadcrumb);
    });

    test('est accessible', async () => {
        const testDom = await fixture(html`
            <sidp-breadcrumb>
                <sidp-breadcrumb-item>test</sidp-breadcrumb-item>
            </sidp-breadcrumb>
        `);
        await expect(testDom).to.be.accessible();
    });

});
