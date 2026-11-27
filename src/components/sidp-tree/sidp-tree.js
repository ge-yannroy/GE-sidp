import {css, html} from 'lit';
import {SidpFormElement} from "../SidpFormElement.js";
import {SidpTreeItem} from "./sidp-tree-item.js";

export class SidpTree extends SidpFormElement {

    static properties = {
        toggleOnSelect: {type: Boolean, reflect: true, attribute: 'toggle-on-select'},
    };

    constructor() {
        super();
        this.toggleOnSelect = false;
    }

    static styles = css`
        :host {
            display: block;
        }
    `;

    render() {
        return html`
            <div role="tree"
                 @sidp-tree-item-select=${this.#onItemSelect}>
                <slot></slot>
            </div>
        `;
    }

    firstUpdated(changedProperties) {
        super.firstUpdated(changedProperties);
        this.querySelectorAll('sidp-tree-item').forEach(node => {
            if (node instanceof SidpTreeItem) {
                node.toggleOnSelect = this.toggleOnSelect;
                if (this.value !== undefined && this.value === node.value) {
                    node.selected = true;
                }
            }
        });
    }

    selectItem(selectedItem) {
        this.querySelectorAll('sidp-tree-item').forEach(item => {
            item.selected = item === selectedItem;
        });
    }

    validate() {
        return {};
    }

    #onItemSelect(event) {
        this.value = event.detail.item.value;
        this.selectItem(event.detail.item);
    }
}

customElements.define('sidp-tree', SidpTree);