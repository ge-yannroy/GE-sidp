import {css, html, LitElement} from "lit";

export class SidpTreeItem extends LitElement {

    static properties = {
        expanded: {type: Boolean, reflect: true},
        selected: {type: Boolean, reflect: true},
        value: {type: String, reflect: true},
        toggleOnSelect: {type: Boolean},
        _hasChildren: {type: Boolean, state: true}
    };

    constructor() {
        super();
        this.expanded = false;
        this.selected = false;
        this.value = undefined;
        this.toggleOnSelect = false;
        this._hasChildren = false;
    }

    static styles = css`
        :host {
            display: block;

            --sidp-tree-item-radius: 4px;
            --sidp-tree-item-padding: 4px 8px;
            --sidp-tree-item-indent: 16px;
            --sidp-tree-item-indent-color: var(--sidp-color-gray-400);

            --sidp-tree-item-hover-color: var(--sidp-color-gray-500);
            --sidp-tree-item-hover-opacity: 12%;
        }

        .row {
            display: flex;
            align-items: center;
            gap: 6px;
            padding: var(--sidp-tree-item-padding);
            border-radius: var(--sidp-tree-item-radius);
            cursor: pointer;
            user-select: none;
            --row-color: transparent;
            --selected-overlay: transparent;
            --hover-overlay: transparent;
            background: linear-gradient(var(--hover-overlay) 0 0), var(--row-color);
        }
  
        :host([selected]) > .row {
            --row-color: var(--sidp-highlight);
        }

        .row:hover {
            --hover-overlay: color-mix(
                    in srgb,
                    var(--sidp-tree-item-hover-color) var(--sidp-tree-item-hover-opacity),
                    transparent
            );
        }

        .toggle {
            width: 1rem;
            height: 1rem;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.2s ease;
            flex-shrink: 0;
        }

        :host([expanded]) > .row .toggle {
            transform: rotate(90deg);
        }

        .toggle.hidden {
            visibility: hidden;
        }

        .label {
            flex: 1;
            min-width: 0;
        }

        .children {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.25s ease;
            margin-left: var(--sidp-tree-item-indent);
            border-left: 1px solid var(--sidp-tree-item-indent-color);
        }

        :host([expanded]) > .children {
            grid-template-rows: 1fr;
        }

        .children-inner {
            overflow: hidden;
            padding-left: 8px;
        }
    `;

    firstUpdated() {
        this.#updateChildrenState();
    }

    #updateChildrenState() {
        const items = [...this.children].filter(
                child => child.tagName.toLowerCase() === 'sidp-tree-item'
        );

        this._hasChildren = items.length > 0;
    }

    #toggle() {
        if (this._hasChildren) {
            this.expanded = !this.expanded;
        }
    }

    #selectItem(event) {
        event.stopPropagation();

        this.dispatchEvent(
                new CustomEvent('sidp-tree-item-select', {
                    bubbles: true,
                    composed: true,
                    detail: {
                        item: this
                    }
                })
        );
    }

    #onRowClick(event) {
        this.#selectItem(event);
        if (this.toggleOnSelect) {
            this.#toggle();
        }
    }

    #onToggleClick(event) {
        event.stopPropagation();
        this.#toggle();
    }

    render() {
        return html`
            <div
                    class="row"
                    role="treeitem"
                    aria-selected=${this.selected}
                    aria-expanded=${this._hasChildren ? String(this.expanded) : 'false'}
                    tabindex="0"
                    @click=${this.#onRowClick}>
                <span class=${this._hasChildren ? 'toggle' : 'toggle hidden'}
                      @click=${this.#onToggleClick}>
                    <slot name="toggle">
                        <sidp-icon>chevron_right</sidp-icon>
                    </slot>
                </span>
                <span class="label">
                    <slot name="label"></slot>
                </span>
            </div>

            <div class="children">
                <div class="children-inner">
                    <slot @slotchange=${this.#updateChildrenState}></slot>
                </div>
            </div>
        `;
    }
}

customElements.define('sidp-tree-item', SidpTreeItem);