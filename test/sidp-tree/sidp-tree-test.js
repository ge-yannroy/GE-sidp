import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpTree} from "../../src/components/sidp-tree/sidp-tree.js";

suite('sidp-tree', () => {

    test('est défini', async () => {
        const el = await fixture(html`
            <sidp-tree>
                <sidp-tree-item expanded>
                    <span slot="label">Ordinateurs</span>
                    <sidp-tree-item>
                        <span slot="label">Portables</span>
                    </sidp-tree-item>
                    <sidp-tree-item>
                        <span slot="label">Tablettes</span>
                    </sidp-tree-item>
                </sidp-tree-item>
            </sidp-tree>
        `);
        expect(el).to.be.instanceOf(SidpTree);
    });
});
