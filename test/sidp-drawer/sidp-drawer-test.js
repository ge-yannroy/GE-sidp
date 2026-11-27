import {expect, fixture, html} from '@open-wc/testing';
import {SidpDrawer} from "../../src/components/sidp-drawer/sidp-drawer.js";

suite('sidp-drawer', () => {

    test('est défini', async () => {
        const sidpDrawer = await fixture(html`
            <sidp-drawer></sidp-drawer>
        `);
        expect(sidpDrawer).to.be.instanceOf(SidpDrawer);
    });

    test('est accessible', async () => {
        const sidpDrawer = await fixture(html`
            <sidp-drawer></sidp-drawer>
        `);
        await expect(sidpDrawer).to.be.accessible();
    });

    test('a les propriétés par défaut', async () => {
        const sidpDrawer = await fixture(html`
            <sidp-drawer></sidp-drawer>
        `);
        expect(sidpDrawer.type).to.equal('');
    });

    test('peut configurer les propriétés via des attributs', async () => {
        const sidpDrawer = await fixture(html`
            <sidp-drawer type="modal" open></sidp-drawer>
        `);
        expect(sidpDrawer.type).to.equal('modal');
    });

    test('peut ouvrir et fermer le tiroir', async () => {
        const sidpDrawer = await fixture(html`
            <sidp-drawer></sidp-drawer>
        `);
        expect(sidpDrawer.open).to.be.false;
        sidpDrawer.toggle();
        expect(sidpDrawer.open).to.be.true;
        sidpDrawer.toggle();
        expect(sidpDrawer.open).to.be.false;
    });
});
