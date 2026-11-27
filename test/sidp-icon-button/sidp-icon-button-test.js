import {expect, fixture, oneEvent} from '@open-wc/testing';
import {html} from 'lit/static-html.js';
import {SidpIconButton} from '../../src/components/sidp-icon-button/sidp-icon-button.js';

suite('sidp-icon-button', () => {

    test('est défini', async () => {
        const el = await fixture(html`
            <sidp-icon-button>
                <sidp-icon>settings</sidp-icon>
            </sidp-icon-button>
        `);
        expect(el).to.be.instanceOf(SidpIconButton);
    });

    test('standard est accessible', async () => {
        const iconButton = await fixture(html`
            <sidp-icon-button>
                <sidp-icon>settings</sidp-icon>
            </sidp-icon-button>
        `);
        await expect(iconButton).to.be.accessible();
    });

    test('filled est accessible', async () => {
        const iconButton = await fixture(html`
            <sidp-icon-button filled>
                <sidp-icon>settings</sidp-icon>
            </sidp-icon-button>
        `);
        await expect(iconButton).to.be.accessible();
    });

    test('outlined est accessible', async () => {
        const iconButton = await fixture(html`
            <sidp-icon-button outlined>
                <sidp-icon>settings</sidp-icon>
            </sidp-icon-button>
        `);
        await expect(iconButton).to.be.accessible();
    });

    test('est cliquable', async () => {
        const sidpIconButton = await fixture(html`
            <sidp-icon-button>
                <sidp-icon>send</sidp-icon>
            </sidp-icon-button>
        `);
        const clickListener = oneEvent(sidpIconButton, 'click');
        sidpIconButton.click();
        const clickEvent = await clickListener;
        expect(clickEvent).to.exist;
    });
});
