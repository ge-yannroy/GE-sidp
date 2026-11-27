import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpTextEditor} from "../../src/components/sidp-text-editor/sidp-text-editor.js";

suite('sidp-text-editor', () => {

    test('est défini', async () => {
        const text = await fixture(html`
            <sidp-text-editor></sidp-text-editor>
        `);
        expect(text).to.be.instanceOf(SidpTextEditor);
    });

    test('type text est accessible', async () => {
        const text = await fixture(html`
            <sidp-text-editor label="My text field"></sidp-text-editor>
        `);
        await expect(text).to.be.accessible();
    });

    test('type textarea est accessible', async () => {
        const textarea = await fixture(html`
            <sidp-text-editor type="textarea" label="My textarea"></sidp-text-editor>
        `);
        await expect(textarea).to.be.accessible();
    });
});
