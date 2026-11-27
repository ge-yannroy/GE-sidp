import {expect, fixture, oneEvent} from '@open-wc/testing';
import {html} from 'lit/static-html.js';
import {SidpChip} from "../../src/components/sidp-chip/sidp-chip.js";

suite('sidp-chip', () => {

    test('est défini', async () => {
        const chip = await buildTestDom();
        expect(chip).to.be.instanceOf(SidpChip);
    });

    test('est accessible', async () => {
        const chip = await buildTestDom();
        await expect(chip).to.be.accessible();
    });

    test('l\'évènement "remove" est envoyé lorsque le chip est supprimé', async () => {
        const chip = await buildTestDom();

        let removeButton =
                chip.shadowRoot.querySelector('md-input-chip')
                        .shadowRoot.querySelector('.trailing.action');

        setTimeout(() => removeButton.click());

        const removeEvent = await oneEvent(chip, 'remove');
        expect(removeEvent).is.not.undefined;
        await expect(removeEvent.type).to.equal('remove');
    });

    async function buildTestDom() {
        return fixture(html`
            <sidp-chip input label="Chip">
            </sidp-chip>
        `);
    }

});
