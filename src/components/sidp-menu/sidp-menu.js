import {html, LitElement} from 'lit';
import '@material/web/menu/menu.js';
import '@material/web/menu/menu-item.js';

export class SidpMenu extends LitElement {

    static properties = {
        /**
         * L'id de l'élément HTML auquel rattacher ce composant.
         * Doit être spécifié, autrement le menu ne s'affichera pas.
         */
        anchor: {type: String},
        positioning: {type: String}
    };

    constructor() {
        super();
        this.anchor = null;
        this.positioning = "fixed";
    }

    firstUpdated() {
        if (this.anchor) {
            const mdMenu = this.renderRoot.querySelector('md-menu');
            const anchorElement = this.getRootNode().querySelector(`#${this.anchor}`);
            mdMenu.anchorElement = anchorElement;
            anchorElement.addEventListener('click', () => mdMenu.open = !mdMenu.open);
        }
    }

    render() {
        return html`
            <md-menu positioning="${this.positioning}" has-overflow>
                <slot></slot>
            </md-menu>
        `;
    }
}

customElements.define('sidp-menu', SidpMenu);