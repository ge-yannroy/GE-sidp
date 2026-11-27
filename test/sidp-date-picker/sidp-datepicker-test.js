import {expect, fixture} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpDatePicker} from "../../src/components/sidp-date-picker/sidp-date-picker.js";

suite('sidp-date-picker', () => {

    test('est défini', async () => {
        const datePicker = await fixture(html`
            <sidp-date-picker></sidp-date-picker>
        `);
        await expect(datePicker).to.be.instanceOf(SidpDatePicker);
    });

    test('est accessible', async () => {
        const datePicker = await fixture(html`
            <sidp-date-picker></sidp-date-picker>
        `);
        await expect(datePicker).to.be.accessible();
    });

});