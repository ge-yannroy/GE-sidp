import {css, html, LitElement, nothing} from 'lit';
import '@material/web/menu/menu-item.js';
import {html as staticHtml} from "lit-html/static.js";

export class SidpMenuItem extends LitElement {

    static properties = {
        /** Le texte principal de l'élément du menu. */
        headline: {type: String},
        /** Une description associée. */
        description: {type: String}
    };

    static styles = css`
        :host {
            --md-menu-item-label-text-color: var(--sidp-menu-item-label-text-color, #1d1b20);
            --md-menu-item-label-text-line-height: var(--sidp-menu-item-label-text-line-height, 1.5rem);
            --md-menu-item-label-text-size: var(--sidp-menu-item-label-text-size, 1rem);
            --md-menu-item-label-text-weight: var(--sidp-menu-item-label-text-weight, 400);
            --md-menu-item-top-space: var(--sidp-menu-item-top-space, 12px);
            --md-menu-item-bottom-space: var(--sidp-menu-item-bottom-space, 12px);
            --md-menu-item-leading-space: var(--sidp-menu-item-leading-space, 16px);
            --md-menu-item-trailing-space: var(--sidp-menu-item-trailing-space, 16px);
            --md-menu-item-one-line-container-height: var(--sidp-menu-item-height, 56px);
            --md-menu-item-leading-icon-color: var(--sidp-menu-item-leading-icon-color, #49454f);
        }
    `;

    constructor() {
        super();
        this.headline = '';
        this.description = undefined;
    }

    render() {
        return html`
            <md-menu-item>
                <div slot="headline" style="text-align: start;">${this.headline}</div>
                <slot name="start" slot="start"></slot>
                <slot name="end" slot="end"></slot>
                ${this.#renderSupportingText()}
            </md-menu-item>
        `;
    }

    #renderSupportingText() {
        const slot = staticHtml`<div slot="supporting-text">${this.description}</div>`;
        return this.description ? slot : nothing;
    }
}

customElements.define('sidp-menu-item', SidpMenuItem);