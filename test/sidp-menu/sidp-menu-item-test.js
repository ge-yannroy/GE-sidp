import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpMenuItem} from "../../src/components/sidp-menu/sidp-menu-item.js";

suite('sidp-menu-item', () => {

    test('est défini', async () => {
        const menuItem = await fixture(html`
            <sidp-menu-item headline="Menu 1"></sidp-menu-item>
        `);
        expect(menuItem).to.be.instanceOf(SidpMenuItem);
    });
});
