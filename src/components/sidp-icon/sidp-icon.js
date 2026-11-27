import {css, html, LitElement} from 'lit';
import '@material/web/icon/icon.js';

export class SidpIcon extends LitElement {
    static properties = {
        /**
         * Pour remplir l'icône.
         */
        filled: {type: Boolean}
    };

    static styles = css`
        :host {
            display: inline-flex;
        }

        md-icon,
        md-icon > * {
            font-size: var(--sidp-icon-size, 24px);
            width: var(--sidp-icon-size, 24px);
            height: var(--sidp-icon-size, 24px);
        }

        md-icon[filled] {
            font-variation-settings: 'FILL' 1;
        }
    `;

    constructor() {
        super();
        this.filled = false;
    }

    render() {
        return html`
            <md-icon ?filled="${this.filled}">
                <slot></slot>
            </md-icon>
        `;
    }
}

customElements.define('sidp-icon', SidpIcon);
