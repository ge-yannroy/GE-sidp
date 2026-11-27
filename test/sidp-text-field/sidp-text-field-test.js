import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpTextField} from "../../src/components/sidp-text-field/sidp-text-field.js";

suite('sidp-text-field', () => {

    test('est défini', async () => {
        const text = await fixture(html`
            <sidp-text-field></sidp-text-field>
        `);
        expect(text).to.be.instanceOf(SidpTextField);
    });

    test('type text est accessible', async () => {
        const text = await fixture(html`
            <sidp-text-field filled label="My text field"></sidp-text-field>
        `);
        await expect(text).to.be.accessible();
    });

    test('type textarea est accessible', async () => {
        const text = await fixture(html`
            <sidp-text-field textarea label="My textarea"></sidp-text-field>
        `);
        await expect(text).to.be.accessible();
    });

    test('la mise à jour de la propriété value est bien propagée au composant wrappé', async () => {
        const component = await fixture(html`
            <sidp-text-field label="Test" required></sidp-text-field>
        `);
        await expect(component).to.be.accessible();

        component.value = 'Hello world!';
        await expect(component.value).to.equal('Hello world!');
        await expect(component.field.value).to.equal(component.value);
        await expect(component.validity.valid).to.be.true;
        await expect(component.field.validity).to.deep.equal(component.validity);

        component.value = '';
        await expect(component.value).to.be.empty;
        await expect(component.field.value).to.equal(component.value);
        await expect(component.validity.valid).to.be.false;
        await expect(component.field.validity).to.deep.equal(component.validity);
    });

    test('la mise à jour de la propriété step est bien propagée au composant wrappé', async () => {
        const component = await fixture(html`
            <sidp-text-field label="Décimal avec step à .01" type="number" step=".01"></sidp-text-field>
        `);
        await expect(component).to.be.accessible();

        component.value = '56.01';
        await expect(component.value).to.equal('56.01');
        await expect(component.field.value).to.equal(component.value);
        await expect(component.validity.valid).to.be.true;
        await expect(component.field.validity).to.deep.equal(component.validity);

        component.value = '56.001';
        await expect(component.value).to.equal('56.001');
        await expect(component.field.value).to.equal(component.value);
        await expect(component.validity.valid).to.be.false;
        await expect(component.field.validity).to.deep.equal(component.validity);
    });

    test('a le focus par défaut lorsque autofocus est présent', async () => {
        const inputWithAutofocus = await fixture(html`
            <sidp-text-field autofocus label="My text field"></sidp-text-field>
        `);
        await expect(inputWithAutofocus).to.have.focus;

        const inputWithoutAutofocus = await fixture(html`
            <sidp-text-field label="My text field"></sidp-text-field>
        `);
        await expect(inputWithoutAutofocus).to.not.have.focus;
    });
});
