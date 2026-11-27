import {css, html, LitElement} from 'lit';

export class SidpBreadcrumb extends LitElement {

    static styles = css`
        .breadcrumb {
            display: flex;
            flex-wrap: wrap;
        }
    `;

    constructor() {
        super();
    }

    render() {
        this.updateComplete.then(() => this.handleSlotChange());

        return html`
            <nav part="base" class="breadcrumb" aria-label=${this.label}>
                <slot @slotchange=${this.handleSlotChange}></slot>
            </nav>

            <span hidden aria-hidden="true">
                <slot name="separator">
                    <sidp-icon>chevron_right</sidp-icon>
                </slot>
            </span>
        `;
    }

    get defaultSlot() {
        return this.renderRoot?.querySelector('slot');
    }

    get separatorSlot() {
        return this.renderRoot?.querySelector('slot[name="separator"]');
    }

    getSeparator() {
        const separator = this.separatorSlot.assignedElements({flatten: true})[0];

        // Clone it, remove ids, and slot it
        const clone = separator.cloneNode(true);
        [clone, ...clone.querySelectorAll('[id]')].forEach(el => el.removeAttribute('id'));
        clone.setAttribute('data-default', '');
        clone.slot = 'separator';

        return clone;
    }

    handleSlotChange() {
        const items = [...this.defaultSlot.assignedElements({flatten: true})].filter(
                item => item.tagName.toLowerCase() === 'sidp-breadcrumb-item'
        );

        items.forEach((item, index) => {
            // Append separators to each item if they don't already have one
            const separator = item.querySelector('[slot="separator"]');
            if (separator === null) {
                // No separator exists, add one
                item.append(this.getSeparator());
            } else if (separator.hasAttribute('data-default')) {
                // A default separator exists, replace it
                separator.replaceWith(this.getSeparator());
            } else {
                // The user provided a custom separator, leave it alone
            }

            // The last breadcrumb item is the "current page"
            if (index === items.length - 1) {
                item.setAttribute('aria-current', 'page');
            } else {
                item.removeAttribute('aria-current');
            }
        });
    }
}

customElements.define('sidp-breadcrumb', SidpBreadcrumb);