import {css, html, LitElement} from 'lit';
import '@shoelace-style/shoelace/dist/components/tooltip/tooltip.js';

export class SidpTooltip extends LitElement {

    static styles = css`
        :host {
            font-family: "Roboto", sans-serif;
        }
        sl-tooltip {
            --show-delay: var(--sidp-tooltip-show-delay, 250ms);
            --hide-delay: var(--sidp-tooltip-hide-delay, 50ms);
            --max-width: var(--sidp-tooltip-max-width);
        }
    `;

    static properties = {
        text: {type: String},
        position: {type: String}, // 'top', 'right', 'bottom' ou 'left'
        hoist: {type: Boolean}
    };

    constructor() {
        super();
        this.text = '';
        this.position = 'top';
        this.hoist = false;
    }

    render() {
        return html`
            <sl-tooltip placement="${this.position}" content="${this.text}" ?hoist="${this.hoist}">
                <slot></slot>
            </sl-tooltip>
        `;
    }
}

customElements.define('sidp-tooltip', SidpTooltip);