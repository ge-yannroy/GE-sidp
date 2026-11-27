import {css, html} from 'lit';
import {SidpListItem} from './sidp-list-item.js';
import '@material/web/list/list.js';
import {SidpFormElement} from "../SidpFormElement.js";

export class SidpList extends SidpFormElement {

    static properties = {
        /** Permet d'indiquer que les éléments de la liste peuvent être sélectionnés. */
        selectable: {type: Boolean},
        /** La liste des éléments de la liste. */
        _items: {type: [], state: true}
    };

    static styles = css`
        :host {
            --md-list-container-color: var(--sidp-list-container-color, color-mix(in srgb, white 70%, var(--sidp-highlight)), #fff);
        }
        
        md-list {
            padding: 8px;
        };
    `;

    constructor() {
        super();
        this.selectable = false;
        this.value = undefined;
        this._items = [];
    }

    render() {
        return html`
            <md-list role="list">
                <slot></slot>
            </md-list>
        `;
    }

    firstUpdated(changedProperties) {
        super.firstUpdated(changedProperties);
        if (this.selectable) {
            this.addEventListener('listItemSelected', this.#handleItemSelected)
            const slot = this.renderRoot.querySelector('slot');
            const childNodes = slot.assignedNodes({flatten: true});
            childNodes.forEach(node => {
                if (node instanceof SidpListItem) {
                    this._items.push(node);
                    if (this.value !== undefined && this.value === node.value) {
                        node.selected = true;
                    }
                }
            });
        }
    }

    validate() {
        if (this.renderRoot && this.required && this.value === undefined) {
            return {
                valid: false,
                valueMissing: true
            };
        }
        return {};
    }

    /**
     * Évènement déclenché par les éléments de cette liste.
     *
     * Désactive la sélection sur les éléments qui ne sont pas celui qui a déclenché l'évènement.
     *
     * @param e l'évènement custom `listItemSelected`
     */
    #handleItemSelected(e) {
        const selectedItem = e.detail.selectedItem;
        this.value = selectedItem.value;
        this._items.forEach(item => {
            if (item !== selectedItem) {
                item.selected = false;
            }
        });
    }
}

customElements.define('sidp-list', SidpList);