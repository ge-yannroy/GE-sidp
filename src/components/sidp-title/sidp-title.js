import {css, html, LitElement} from 'lit';
import {classMap} from "lit/directives/class-map.js";
import '../sidp-icon/sidp-icon.js';

export class SidpTitle extends LitElement {

    static styles = css`
        div,
        div.small {
            margin-top: 0;
            font-weight: normal;
        }

        div {
            font-size: 1.5rem;
            margin-bottom: 1rem;
            line-height: 1.1;
        }

        div.small {
            font-size: 1rem;
            margin-bottom: 0;
        }

        div > sidp-icon,
        div.small > sidp-icon{
            color: var(--sidp-primary);
            vertical-align: middle;
        }

        div.small > sidp-icon {
            --sidp-icon-size: 20px;
        }
    `;

    static properties = {
        icon: {type: String},
        small: {type: Boolean}
    };

    constructor() {
        super();
        this.icon = '';
        this.small = false;
    }

    render() {
        return html`
            <div class=${classMap({'small': this.small})}>
                <sidp-icon>${this.icon}</sidp-icon>
                <slot></slot>
            </div>
        `;
    }
}

customElements.define('sidp-title', SidpTitle);