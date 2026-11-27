import {expect, fixture, oneDefaultPreventedEvent, oneEvent} from '@open-wc/testing';
import {html} from 'lit/static-html.js';
import {SidpButton} from "../../src/components/sidp-button/sidp-button.js";

suite('sidp-button', () => {

    test('est défini', async () => {
        const sidpButton = await fixture(html`
            <sidp-button>my button</sidp-button>
        `);
        expect(sidpButton).to.be.instanceOf(SidpButton);
    });

    test('text est accessible', async () => {
        const sidpButton = await fixture(html`
            <sidp-button>accessible</sidp-button>
        `);
        await expect(sidpButton).to.be.accessible();
    });

    test('filled est accessible', async () => {
        const sidpButton = await fixture(html`
            <sidp-button filled>accessible</sidp-button>
        `);
        await expect(sidpButton).to.be.accessible();
    });

    test('outlined est accessible', async () => {
        const sidpButton = await fixture(html`
            <sidp-button outlined>accessible</sidp-button>
        `);
        await expect(sidpButton).to.be.accessible();
    });

    test('avec icône est accessible', async () => {
        const sidpButton = await fixture(html`
            <sidp-button filled icon="house">accessible</sidp-button>
        `);
        await expect(sidpButton).to.be.accessible();
    });

    test('est cliquable', async () => {
        const sidpButton = await fixture(html`
            <sidp-button type="button">click me</sidp-button>
        `);
        const clickListener = oneEvent(sidpButton, 'click');
        sidpButton.click();
        const clickEvent = await clickListener;
        expect(clickEvent).to.exist;
    });

    test('soumet les formulaires', async () => {
        const form = await fixture(html`
            <form method="post">
                <input type="text" name="someText" value="test value"/>
                <sidp-button filled>submit</sidp-button>
            </form>
        `);
        const submitListener = oneDefaultPreventedEvent(form, 'submit');
        form.querySelector('sidp-button').click();
        const submitEvent = await submitListener;
        expect(submitEvent).to.exist;
    });

    test('reset les formulaires', async () => {
        const form = await fixture(html`
            <form method="post">
                <input type="text" name="someText" value="test value"/>
                <sidp-button outlined type="reset">submit</sidp-button>
            </form>
        `);
        const resetListener = oneDefaultPreventedEvent(form, 'reset');
        form.querySelector('sidp-button').click();
        const resetEvent = await resetListener;
        expect(resetEvent).to.exist;
    });
});
