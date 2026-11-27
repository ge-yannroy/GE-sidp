import {expect, fixture, oneEvent} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpSwitch} from "../../src/components/sidp-switch/sidp-switch.js";

suite('sidp-switch', () => {

    test('est défini', async () => {
        const sidpSwitch = await fixture(html`
            <sidp-switch label-after="Label Example"></sidp-switch>
        `);
        expect(sidpSwitch).to.be.instanceOf(SidpSwitch);
    });

    test('est accessible', async () => {
        const sidpSwitch = await fixture(html`
            <sidp-switch label-after="Label Example"></sidp-switch>
        `);
        await expect(sidpSwitch).to.be.accessible();
    });

    test('le clic déclenche l\'évènement "change"', async () => {
        const sidpSwitch = await fixture(html`
            <sidp-switch label-after="Label Example"></sidp-switch>
        `);
        const mdSwitch = sidpSwitch.shadowRoot.querySelector('md-switch');
        setTimeout(() => mdSwitch.click());
        const changeEvent = await oneEvent(sidpSwitch, 'change');
        expect(changeEvent).to.exist;
        expect(sidpSwitch.selected).to.be.true;
    });
});
