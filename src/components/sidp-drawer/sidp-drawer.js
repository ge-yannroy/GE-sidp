import {css, html, LitElement} from 'lit';
import '@material/mwc-drawer/mwc-drawer.js';

export class SidpDrawer extends LitElement {

    static properties = {
        /**
         * Définit le type de drawer :
         * - chaîne vide : aligne le drawer avec la page et déplace le contenu de l'application
         * - dismissible : déplace le contenu pour afficher le drawer sur le côté
         * - modal : affiche le drawer par-dessus le contenu
         */
        type: {type: String, reflect: true},
        /**
         * Permet d'ouvrir/fermer le drawer.
         */
        open: {type: Boolean, reflect: true}
    };

    static styles = css`
        :host {
            --mdc-theme-surface: color-mix(in srgb, white 70%, var(--sidp-highlight));
            --mdc-drawer-width: var(--sidp-drawer-width, 18rem);
        }
        mwc-drawer {
            position: fixed; /* sinon le drawer passe au-dessus de la top-app-bar quand on scroll */
            width: 100%;
            height: var(--sidp-drawer-height, 100%);
        }
    `;

    constructor() {
        super();
        this.type = '';
        this.open = false;
    }

    render() {
        return html`
            <mwc-drawer type="${this.type}" ?open="${this.open}">
                <slot></slot>
                <slot name="appContent" slot="appContent"></slot>
            </mwc-drawer>
        `;
    }

    toggle() {
        this.open = !this.open;
    }
}

customElements.define('sidp-drawer', SidpDrawer);