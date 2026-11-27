import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpTabs} from "../../src/components/sidp-tabs/sidp-tabs.js";

suite('sidp-tabs', () => {

    test('est défini', async () => {
        const tabs = await fixture(html`
            <sidp-tabs id="primary-tabs">
                <sidp-primary-tab active>Tab 1</sidp-primary-tab>
                <sidp-primary-tab>Tab 2</sidp-primary-tab>
                <sidp-primary-tab>Tab 3</sidp-primary-tab>
            </sidp-tabs>

            <div id="primary-tabs-panels">
                <div id="primary-panel1" role="tabpanel">Contenu Tab 1</div>
                <div id="primary-panel2" role="tabpanel" hidden>Contenu Tab 2</div>
                <div id="primary-panel3" role="tabpanel" hidden>Contenu Tab 3</div>
            </div>
        `);
        expect(tabs).to.be.instanceOf(SidpTabs);
    });

    test('primary est accessible', async () => {
        const tabs = await fixture(html`
            <sidp-tabs id="primary-tabs">
                <sidp-primary-tab active>Tab 1</sidp-primary-tab>
                <sidp-primary-tab>Tab 2</sidp-primary-tab>
                <sidp-primary-tab>Tab 3</sidp-primary-tab>
            </sidp-tabs>

            <div id="primary-tabs-panels">
                <div id="primary-panel1" role="tabpanel">Contenu Tab 1</div>
                <div id="primary-panel2" role="tabpanel" hidden>Contenu Tab 2</div>
                <div id="primary-panel3" role="tabpanel" hidden>Contenu Tab 3</div>
            </div>
        `);
        await expect(tabs).to.be.accessible();
    });

    test('secondary est accessible', async () => {
        const tabs = await fixture(html`
            <sidp-tabs id="secondary-tabs">
                <sidp-secondary-tab active>Tab 1</sidp-secondary-tab>
                <sidp-secondary-tab>Tab 2</sidp-secondary-tab>
                <sidp-secondary-tab>Tab 3</sidp-secondary-tab>
            </sidp-tabs>

            <div id="secondary-tabs-panels">
                <div id="secondary-panel1" role="tabpanel">Contenu Tab 1</div>
                <div id="secondary-panel2" role="tabpanel" hidden>Contenu Tab 2</div>
                <div id="secondary-panel3" role="tabpanel" hidden>Contenu Tab 3</div>
            </div>
        `);
        await expect(tabs).to.be.accessible();
    });
});
