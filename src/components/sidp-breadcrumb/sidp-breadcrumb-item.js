import {css, html, LitElement} from "lit";
import {classMap} from "lit/directives/class-map.js";

export class SidpBreadcrumbItem extends LitElement {

    static properties = {
        renderType: {type: String},
        href: {type: String},
        _hasPrefix: {type: Boolean, state: true},
        _hasSuffix: {type: Boolean, state: true}
    };

    static styles = css`
        :host {
            display: inline-flex;
        }

        .breadcrumb-item {
            display: inline-flex;
            align-items: flex-start;
            font-size: var(--sidp-font-size-small);
            font-weight: var(--sidp-font-weight-semibold);
            color: var(--sidp-color-gray-600);
            line-height: var(--sidp-line-height-normal);
            white-space: nowrap;
        }

        .breadcrumb-item__label {
            display: inline-block;
            font-family: inherit;
            font-size: inherit;
            font-weight: inherit;
            line-height: inherit;
            text-decoration: none;
            color: inherit;
            background: none;
            border: none;
            border-radius: 0.25rem;
            padding: 0;
            margin: 0;
            cursor: pointer;
            transition: 150ms --color;
        }

        :host(:not(:last-of-type)) .breadcrumb-item__label {
            color: var(--sidp-primary);
        }

        :host(:not(:last-of-type)) .breadcrumb-item__label:hover {
            color: color-mix(in srgb, var(--sidp-highlight) 70%, black);
        }

        :host(:not(:last-of-type)) .breadcrumb-item__label:active {
            color: var(--sidp-primary);
        }

        .breadcrumb-item__prefix,
        .breadcrumb-item__suffix {
            display: flex;
            flex: 0 0 auto;
            align-items: flex-start;
            color: var(--sidp-primary);
        }

        .breadcrumb-item--has-prefix .breadcrumb-item__prefix {
            display: inline-flex;
            margin-inline-end: var(--sl-spacing-x-small);
        }

        .breadcrumb-item--has-suffix .breadcrumb-item__suffix {
            display: inline-flex;
            margin-inline-start: var(--sl-spacing-x-small);
        }

        :host(:last-of-type) .breadcrumb-item__separator {
            display: none;
        }

        .breadcrumb-item__separator {
            display: inline-flex;
            align-items: center;
            margin: 0 var(--sl-spacing-x-small);
            user-select: none;
            -webkit-user-select: none;
        }
    `;

    constructor() {
        super();
        this.renderType = 'button';
        this.href = '';
        this._hasPrefix = false;
        this._hasSuffix = false;
    }

    firstUpdated() {
        const prefixSlot = this.shadowRoot.querySelector('slot[name=prefix]');
        this._hasPrefix = prefixSlot.assignedNodes({flatten: true}).length > 0;
        const suffixSlot = this.shadowRoot.querySelector('slot[name=suffix]');
        this._hasSuffix = suffixSlot.assignedNodes({flatten: true}).length > 0;
    }

    handleSlotChange() {
        if (this.href) {
            this.renderType = 'link';
            return;
        }

        this.renderType = 'button';
    }

    render() {
        return html`
            <div part="base"
                 class=${classMap({
                     'breadcrumb-item': true,
                     'breadcrumb-item--has-prefix': this._hasPrefix,
                     'breadcrumb-item--has-suffix': this._hasSuffix
                 })}>

                ${this.#renderPrefix()}

                ${this.renderType === 'link'
                        ? html`
                            <a part="label"
                               class="breadcrumb-item__label breadcrumb-item__label--link"
                               href="${this.href}">
                                <slot @slotchange=${this.handleSlotChange}></slot>
                            </a>
                        `
                        : ''}

                ${this.renderType === 'button'
                        ? html`
                            <button part="label" type="button"
                                    class="breadcrumb-item__label breadcrumb-item__label--button">
                                <slot @slotchange=${this.handleSlotChange}></slot>
                            </button>
                        `
                        : ''}

                ${this.#renderSuffix()}

                <span part="separator" class="breadcrumb-item__separator" aria-hidden="true">
                    <slot name="separator"></slot>
                </span>
            </div>
        `;
    }

    #renderPrefix() {
        const slot = html`
            <slot name="prefix"></slot>`;
        return this._hasPrefix ? html`<span part="prefix" class="breadcrumb-item__prefix">${slot}</span>` : slot;
    }

    #renderSuffix() {
        const slot = html`
            <slot name="suffix"></slot>`;
        return this._hasPrefix ? html`<span part="suffix" class="breadcrumb-item__suffix">${slot}</span>` : slot;
    }
}

customElements.define('sidp-breadcrumb-item', SidpBreadcrumbItem);