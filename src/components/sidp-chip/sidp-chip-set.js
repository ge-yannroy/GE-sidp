import {html, LitElement} from 'lit';
import '@material/web/chips/chip-set.js';

export class SidpChipSet extends LitElement {

    render() {
        return html`
            <md-chip-set>
                <slot></slot>
            </md-chip-set>
        `;
    }
}

customElements.define('sidp-chip-set', SidpChipSet);