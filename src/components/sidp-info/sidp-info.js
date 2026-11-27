import {css, html, LitElement} from 'lit';
import {classMap} from "lit/directives/class-map.js";
import {marked} from 'marked';

export class SidpInfo extends LitElement {

    static styles = css`
        .sidp-info {
            display: flex;
            flex-flow: column;
            line-height: normal;
        }

        .sidp-info.right {
            align-items: flex-end;
        }

        .sidp-info.info > .content,
        .sidp-info.info > .label {
            color: var(--sidp-info);
        }

        .sidp-info.success > .content,
        .sidp-info.success > .label {
            color: var(--sidp-success);
        }

        .sidp-info.error > .content,
        .sidp-info.error > .label {
            color: var(--sidp-error);
        }

        .sidp-info.warning > .content,
        .sidp-info.warning > .label {
            color: var(--sidp-warning);
        }

        .sidp-info > .label {
            color: var(--sidp-info-label-color, black);
            font-size: var(--sidp-font-size-small);
        }

        .sidp-info.right > .label {
            text-align: end;
        }

        .sidp-info.large > .label {
            font-size: var(--sidp-font-size-medium);
        }

        .sidp-info > .content {
            font-size: var(--sidp-font-size-medium);
            font-weight: var(--sidp-font-weight-semibold);
        }

        .sidp-info.large > .content {
            font-size: var(--sidp-font-size-large);
            font-weight: var(--sidp-font-weight-bold);
        }

        .sidp-info.discreet > .content {
            color: gray;
            font-size: var(--sidp-font-size-medium);
            font-weight: var(--sidp-font-weight-normal);
            font-style: italic;
        }

        .sidp-info.markdown > .content {
            font-weight: var(--sidp-font-weight-normal);
        }

        .sidp-info.markdown > .content > p:first-child {
            margin-top: 0;
        }
    `;

    static properties = {
        label: {type: String},
        large: {type: Boolean},
        right: {type: Boolean},
        discreet: {type: Boolean},
        type: {type: String},
        markdown: {type: Boolean},
        icon: {type: String}
    };

    constructor() {
        super();
        this.label = '';
        this.large = false;
        this.right = false;
        this.discreet = false;
        this.type = '';
        this.markdown = false;
        this.icon = '';
    }

    firstUpdated() {
        if (!this.markdown) {
            return;
        }
        const slot = this.renderRoot.querySelector('slot');
        if (!slot) {
            return;
        }
        const content = slot.assignedNodes()
                .map(node => node.textContent)
                .join('');
        const htmlContent = marked.parse(content, {
            breaks: true,
            gfm: true
        });
        const contentElement = this.renderRoot.querySelector('.content');
        contentElement.innerHTML = htmlContent;
    }

    render() {
        return html`
            <div class=${classMap({
                'sidp-info': true,
                'large': this.large,
                'right': this.right,
                'discreet': this.discreet,
                'markdown': this.markdown,
                'info': this.type === 'info',
                'error': this.type === 'error',
                'warning': this.type === 'warning',
                'success': this.type === 'success'
            })}>
                <div class="label">${this.label}</div>
                <div class="content">
                    ${this.icon && this.icon.trim() !== ''
                            ? html`<sidp-icon>${this.icon}</sidp-icon>`
                            : html`<slot></slot>`
                    }
                </div>
            </div>
        `;
    }
}

customElements.define('sidp-info', SidpInfo);