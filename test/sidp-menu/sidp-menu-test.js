import {elementUpdated, expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpMenu} from "../../src/components/sidp-menu/sidp-menu.js";

suite('sidp-menu', () => {

    test('est défini', async () => {
        const menu = await fixture(html`
            <sidp-menu>
                <sidp-menu-item headline="Menu 1"></sidp-menu-item>
                <sidp-menu-item headline="Menu 2"></sidp-menu-item>
            </sidp-menu>
        `);
        expect(menu).to.be.instanceOf(SidpMenu);
    });

    test('est accessible', async () => {
        const menu = await fixture(html`
            <sidp-menu>
                <sidp-menu-item headline="Menu 1"></sidp-menu-item>
                <sidp-menu-item headline="Menu 2"></sidp-menu-item>
            </sidp-menu>
        `);
        await expect(menu).to.be.accessible();
    });

    test('s\'affiche', async () => {
        const testDom = await fixture(html`
            <div>
                <sidp-button id="menu-button">Open menu</sidp-button>
                <sidp-menu anchor="menu-button">
                    <sidp-menu-item headline="Menu 1"></sidp-menu-item>
                    <sidp-menu-item headline="Menu 2"></sidp-menu-item>
                </sidp-menu>
            </div>
        `);
        const button = testDom.querySelector('sidp-button');
        const sidpMenu = testDom.querySelector('sidp-menu');
        await button.click();
        await elementUpdated(sidpMenu.shadowRoot.querySelector('md-menu'));
        // on déclare la variable après que l'élément ait été updated
        // sinon on ne verra pas l'attribut
        const menu = sidpMenu.shadowRoot.querySelector('md-menu');
        expect(menu).to.have.attr('open');
    });
});
