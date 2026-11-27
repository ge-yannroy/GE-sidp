import {elementUpdated, expect, fixture, oneEvent} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpDialog} from "../../src/components/sidp-dialog/sidp-dialog.js";
import "../../src/components/sidp-button/sidp-button.js";

const getElement = (dom, elementId) => {
    return dom.querySelector(elementId);
};

suite('sidp-dialog', () => {

    test('est défini', async () => {
        const dialog = await fixture(html`
            <sidp-dialog></sidp-dialog>
        `);
        expect(dialog).to.be.instanceOf(SidpDialog);
    });

    test('est accessible', async () => {
        const dialog = await fixture(html`
            <sidp-dialog>settings</sidp-dialog>
        `);
        await expect(dialog).to.be.accessible();
    });

    test('s\'ouvre au clic sur un élément déclencheur', async () => {
        const testDom = await fixture(html`
            <div>
                <sidp-button id="bt-open-dialog">Open dialog</sidp-button>
                <sidp-dialog>
                    <div slot="headline">Titre du dialog</div>
                    <div slot="content">Contenu du dialog !</div>
                </sidp-dialog>
            </div>
        `);
        const btOpenDialog = testDom.querySelector('#bt-open-dialog');
        btOpenDialog.addEventListener('click', () => sidpDialog.show());
        const sidpDialog = testDom.querySelector('sidp-dialog');
        // dialog non ouvert par défaut
        expect(sidpDialog.shadowRoot.querySelector('md-dialog')).to.not.have.attr('open');
        setTimeout(() => btOpenDialog.click());
        const openedEvent = await oneEvent(sidpDialog, 'opened');
        expect(openedEvent).is.not.undefined;
        expect(openedEvent.type).to.equal('opened');
        expect(sidpDialog.shadowRoot.querySelector('md-dialog')).to.have.attr('open');
    });

    test('retourne la valeur du bouton sur lequel on appuie', async () => {
        const testDom = await fixture(html`
            <div>
                <sidp-button id="bt-open-dialog">Open dialog</sidp-button>
                <sidp-dialog>
                    <div slot="headline">Titre du dialog</div>
                    <form id="form-dialog" slot="content" method="dialog">Contenu du dialog !</form>
                    <div slot="actions">
                        <sidp-button id="bt-ok" form="form-dialog" value="OK">OK</sidp-button>
                    </div>
                </sidp-dialog>
            </div>
        `);
        const btOpenDialog = getElement(testDom, '#bt-open-dialog');
        // ouvre le dialog au click du bouton
        const sidpDialog = testDom.querySelector('sidp-dialog');
        btOpenDialog.addEventListener('click', () => sidpDialog.show());
        setTimeout(() => btOpenDialog.click());
        await oneEvent(sidpDialog, 'opened');
        const btOk = testDom.querySelector('#bt-ok');
        // fermer le dialog au clic sur le bouton cancel
        setTimeout(() => btOk.click());
        const closedEvent = await oneEvent(sidpDialog, 'closed');
        expect(closedEvent).is.not.undefined;
        expect(closedEvent.type).to.equal('closed');
        expect(sidpDialog.returnValue).to.equal('OK');
    });
});
