import {expect, fixture, oneEvent} from '@open-wc/testing';
import {html} from 'lit/static-html.js';
import {SidpList} from '../../src/components/sidp-list/sidp-list.js';

suite('sidp-list', () => {

    test('est défini', async () => {
        const list = await fixture(html`
            <sidp-list>
                <sidp-list-item text="Item 1"></sidp-list-item>
                <sidp-list-item text="Item 2"></sidp-list-item>
            </sidp-list>
        `);
        expect(list).to.be.instanceOf(SidpList);
    });

    test("permet d'indiquer l'élément sélectionné", async () => {
        const testDom = await fixture(html`
            <div>
                <sidp-list selectable>
                    <sidp-list-item text="Item 1"></sidp-list-item>
                    <sidp-list-item text="Item 2"></sidp-list-item>
                </sidp-list>
            </div>
        `);
        const items = testDom.querySelectorAll('sidp-list-item');
        // aucun élément sélectionné
        expect(items[0].selected).to.be.false;
        expect(items[1].selected).to.be.false;
        // click sur le premier item
        setTimeout(() => items[0].click());
        await oneEvent(items[0], 'click');
        // il est sélectionné et le second ne l'est pas
        expect(items[0].selected).to.be.true;
        expect(items[1].selected).to.be.false;
        // click sur le second item
        setTimeout(() => items[1].click());
        await oneEvent(items[1], 'click');
        // il est sélectionné et le premier a été désélectionné
        expect(items[0].selected).to.be.false;
        expect(items[1].selected).to.be.true;
    });
});
