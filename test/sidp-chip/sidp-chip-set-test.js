import {expect, fixture} from '@open-wc/testing';
import {html} from 'lit/static-html.js';
import {SidpChipSet} from '../../src/components/sidp-chip/sidp-chip-set.js';

suite('sidp-chip-set', () => {

    test('est défini', async () => {
        const set = await fixture(html`
            <sidp-chip-set>
                <sidp-chip assist label="Assist Chip"></sidp-chip>
                <sidp-chip input label="Input Chip"></sidp-chip>
                <sidp-chip filter label="Filter Chip"></sidp-chip>
                <sidp-chip sugesstion label="Suggestion Chip"></sidp-chip>
            </sidp-chip-set>
        `);
        expect(set).to.be.instanceOf(SidpChipSet);
    });

    test('est accessible', async () => {
        const set = await fixture(html`
            <sidp-chip-set>
                <sidp-chip assist label="Assist Chip"></sidp-chip>
                <sidp-chip input label="Input Chip"></sidp-chip>
                <sidp-chip filter label="Filter Chip"></sidp-chip>
                <sidp-chip sugesstion label="Suggestion Chip"></sidp-chip>
            </sidp-chip-set>
        `);
        await expect(set).to.be.accessible();
    });
});
