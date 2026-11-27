import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpSelect} from "../../src/components/sidp-select/sidp-select.js";

suite('sidp-select', () => {

    test('est défini', async () => {
        const select = await fixture(html`
            <sidp-select id="select-input" title="Titre" aria-label="Test label" name="select-input" label='My Label'>
                <sidp-select-option headline="-"></sidp-select-option>
                <sidp-select-option value="apple" headline="Pomme"></sidp-select-option>
                <sidp-select-option value="abricot" headline="Abricot"></sidp-select-option>
                <sidp-select-option value="abricots" headline="Abricots"></sidp-select-option>
                <sidp-select-option value="avocat" headline="Avocat"></sidp-select-option>
                <sidp-select-option value="pomme_verte" headline="Pomme verte"></sidp-select-option>
                <sidp-select-option value="raisin" headline="Raisin"></sidp-select-option>
                <sidp-select-option value="radis" headline="Radis"></sidp-select-option>
                <sidp-select-option value="orange" headline="Orange"></sidp-select-option>
            </sidp-select>
        `);
        expect(select).to.be.instanceOf(SidpSelect);
    });

    test('est accessible', async () => {
        const select = await fixture(html`
            <label for="passwordLabel" aria-describedby="passwordDescription">Password</label> 
            <sidp-select id="passwordLabel" aria-labelledby="passwordDescription" title="Titre" aria-label="field1label" name="select-input" label='My Label'></sidp-select>
        `);
        await expect(select).to.be.accessible();
    });
});
