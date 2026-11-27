import {elementUpdated, expect, fixture, oneEvent, waitUntil} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpAlert} from "../../src/components/sidp-alert/sidp-alert.js";

suite('sidp-alert', () => {

    test('est défini', async () => {
        const sidpAlert = await fixture(html`
            <sidp-alert type="info" closeable>
                Test message
            </sidp-alert>
        `);
        expect(sidpAlert).to.be.instanceOf(SidpAlert);
    });

    test('est accessible', async () => {
        const testDom = await fixture(html`
            <div>
                <sidp-alert closable type="info">
                    Message d'information
                </sidp-alert>
            </div>
        `);
        await expect(testDom).to.be.accessible();
    });

    test('s\'affiche puis disparaît', async () => {
        const testDom = await fixture(html`
            <div>
                <sidp-button>Open toast alert</sidp-button>
                <sidp-alert hidden duration="500">Message d'information</sidp-alert>
            </div>
        `);
        const button = testDom.querySelector('sidp-button');
        const sidpAlert = testDom.querySelector('sidp-alert');
        button.addEventListener('click', e => {
            sidpAlert.toast();
        });
        await button.click();
        await elementUpdated(document.querySelector('.sl-toast-stack'));
        const alert = document.querySelector('.sl-toast-stack').querySelector('sl-alert');
        expect(alert).to.be.visible;
        setTimeout(() => expect(alert).to.not.be.visible, 1000)
    });

 });
