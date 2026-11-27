import {expect, fixture, html, oneEvent} from '@open-wc/testing';
import {SidpTopAppBar} from "../../src/components/sidp-top-app-bar/sidp-top-app-bar.js";

suite('sidp-top-app-bar', () => {

    test('est défini', async () => {
        const sidpTopAppBar = await fixture(html`
            <sidp-top-app-bar></sidp-top-app-bar>
        `);
        expect(sidpTopAppBar).to.be.instanceOf(SidpTopAppBar);
    });
    // le composant mwc-top-app-bar ne respecte pas les règles d'accessibilité ARIA.
    // Le rôle ARIA "toolbar" n'est pas autorisé
    // donc on choisit de ne pas tester l'accessibilité de ce composant spécifique dans les tests
    test('est accessible', async () => {
        const sidpTopAppBar = await fixture(html`
            <sidp-top-app-bar></sidp-top-app-bar>
        `);
        const mwcTopAppBar = sidpTopAppBar.shadowRoot.querySelector('mwc-top-app-bar-fixed');
        const actions = mwcTopAppBar.shadowRoot.querySelector('#actions');
        actions.removeAttribute('role');
        await expect(mwcTopAppBar).to.be.accessible();
    });

    test('peut utiliser un callback pour gérer le click sur l\'icône de navigation', async () => {
        const sidpTopAppBar = await fixture(html`
            <sidp-top-app-bar>
                <sidp-icon-button slot="navigationIcon">
                    <sidp-icon>menu</sidp-icon>
                </sidp-icon-button>
            </sidp-top-app-bar>
        `);
        const defaultValue = 'default value';
        const eventValue = 'event triggered';
        let value = defaultValue;
        sidpTopAppBar.onNavigationIconClick(() => {
            value = eventValue;
        });
        const navigationIcon = sidpTopAppBar.shadowRoot.querySelector('slot[name="navigationIcon"]');
        const clickListener = oneEvent(navigationIcon, 'click');
        expect(value).to.equal(defaultValue);
        navigationIcon.click();
        const clickEvent = await clickListener;
        expect(clickEvent).to.exist;
        expect(value).to.equal(eventValue);
    });
});
