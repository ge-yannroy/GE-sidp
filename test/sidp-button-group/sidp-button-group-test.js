import {expect, fixture, oneDefaultPreventedEvent, oneEvent} from '@open-wc/testing';
import {html} from 'lit/static-html.js';
import {SidpButton} from "../../src/components/sidp-button/sidp-button.js";
import {SidpButtonGroup} from "../../src/components/sidp-button-group/sidp-button-group.js";

suite('sidp-button-group', () => {

    test('est défini', async () => {
        const testDom = await fixture(html`
            <sidp-button-group>my button group</sidp-button-group>
        `);
        expect(testDom).to.be.instanceOf(SidpButtonGroup);
    });

    test('est cliquable', async () => {
        const testDom = await fixture(html`
            <sidp-button-group>
                <sidp-button filled disabled>filled désactivé</sidp-button>
                <sidp-button class="danger" filled>filled libellé de base12</sidp-button>
                <sidp-button id="bt-open-gfilled2-menufilled" icon="arrow_drop_down" filled>cliquer ici pour menu</sidp-button>
            </sidp-button-group>
            <sidp-menu anchor="bt-open-gfilled2-menufilled">
                <sidp-menu-item headline="filled menu 11"></sidp-menu-item>
                <sidp-menu-item headline="filled menu 12"></sidp-menu-item>
            </sidp-menu>
        `);
        const clickListener = oneEvent(testDom, 'click');
        testDom.click();
        const clickEvent = await clickListener;
        expect(clickEvent).to.exist;
    });

    test('est cliquable sur les boutons', async () => {
        const testDom = await fixture(html`
            <sidp-button-group>
                <sidp-button filled disabled>filled désactivé</sidp-button>
                <sidp-button class="danger" filled>filled libellé de base12</sidp-button>
                <sidp-button id="bt-open-gfilled2-menufilled" icon="arrow_drop_down" filled>cliquer ici pour menu</sidp-button>
            </sidp-button-group>
            <sidp-menu anchor="bt-open-gfilled2-menufilled">
                <sidp-menu-item headline="filled menu 11"></sidp-menu-item>
                <sidp-menu-item headline="filled menu 12"></sidp-menu-item>
            </sidp-menu>
        `);
        let sidpButton = testDom.querySelector('sidp-button.danger');
        const clickListener = oneEvent(sidpButton, 'click');
        sidpButton.click();
        const clickEvent = await clickListener;
        expect(clickEvent).to.exist;
    });

    test('soumet les formulaires', async () => {
        const formDom = await fixture(html`
            <form method="post">
                <input type="text" name="someText" value="test value"/>
                <sidp-button-group>
                    <sidp-button type="button" outlined>outlined libellé de base1</sidp-button>
                    <sidp-button type="button" outlined disabled>outlined désactivé</sidp-button>
                    <sidp-button type="submit" outlined>Submit form</sidp-button>
                    <sidp-button type="button" id="bt-open-goutlined-menuoutlined" icon="arrow_drop_down" outlined></sidp-button>
                </sidp-button-group>
                <sidp-menu anchor="bt-open-goutlined-menuoutlined">
                    <sidp-menu-item headline="outlined menu 1"></sidp-menu-item>
                    <sidp-menu-item headline="outlined menu 2"></sidp-menu-item>
                </sidp-menu>
            </form>
        `);
        const submitListener = oneDefaultPreventedEvent(formDom, 'submit');
        formDom.querySelector('sidp-button[type="submit"]').click();
        const submitEvent = await submitListener;
        expect(submitEvent).to.exist;
    });

});
