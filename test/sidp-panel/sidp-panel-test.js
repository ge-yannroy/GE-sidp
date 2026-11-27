import {expect, fixture, oneEvent, aTimeout} from "@open-wc/testing";
import {html} from "lit/static-html.js";
import {SidpPanel} from "../../src/components/sidp-panel/sidp-panel.js";

suite('sidp-panel', () => {

    test('est défini', async () => {
        const el = await fixture(html`
            <sidp-panel>
                <div slot="summary">Résumé</div>
                <div slot="content">Contenu</div>
            </sidp-panel>
        `);
        expect(el).to.be.instanceOf(SidpPanel);
    });

    test('ouvre et ferme via clic sur toggle', async () => {
        const el = await fixture(html`
            <sidp-panel opened>
                <div slot="summary">Résumé</div>
                <div slot="content">Contenu</div>
            </sidp-panel>
        `);
        const toggle = el.shadowRoot.querySelector('.sidp-panel-left');

        expect(el.opened).to.be.true;

        toggle.click();
        await aTimeout(300);
        expect(el.opened).to.be.false;

        toggle.click();
        await aTimeout(300);
        expect(el.opened).to.be.true;
    });

    test('ouvre via clic sur la zone summary', async () => {
        const el = await fixture(html`
      <sidp-panel>
        <div slot="summary">Résumé</div>
        <div slot="content">Contenu</div>
      </sidp-panel>
    `);

        const header = el.shadowRoot.querySelector('.sidp-panel-header');
        expect(el.opened).to.be.false;

        header.click();
        await aTimeout(300);

        expect(el.opened).to.be.true;
    });

    test('propriété summaryAlwaysVisible affecte les classes du header', async () => {
        const el = await fixture(html`
      <sidp-panel summary-always-visible>
        <div slot="summary">Résumé</div>
        <div slot="content">Contenu</div>
      </sidp-panel>
    `);
        const header = el.shadowRoot.querySelector('.sidp-panel-header');
        expect(header.classList.contains('animate')).to.be.false;
        expect(header.classList.contains('fixed')).to.be.true;
    });

    test('toggle() met à jour la propriété opened', async () => {
        const el = await fixture(html`
      <sidp-panel>
        <div slot="summary">Résumé</div>
        <div slot="content">Contenu</div>
      </sidp-panel>
    `);
        expect(el.opened).to.be.false;
        el.toggle();
        await aTimeout(50);
        expect(el.opened).to.be.true;
        el.toggle();
        await aTimeout(50);
        expect(el.opened).to.be.false;
    });

    test('structure DOM correcte selon état opened', async () => {
        const el = await fixture(html`
      <sidp-panel opened>
        <div slot="summary">Résumé</div>
        <div slot="content">Contenu</div>
      </sidp-panel>
    `);
        const body = el.shadowRoot.querySelector('.sidp-panel-body');
        const icon = el.shadowRoot.querySelector('.sidp-panel-icon');
        expect(body.style.maxHeight).to.not.equal('0');
        expect(getComputedStyle(icon).transform).to.include('matrix');
    });
});
