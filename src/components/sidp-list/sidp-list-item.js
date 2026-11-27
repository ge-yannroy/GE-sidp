import {css, html, LitElement, nothing} from 'lit';
import '@material/web/list/list-item.js';
import {html as staticHtml} from "lit-html/static.js";

export class SidpListItem extends LitElement {

    static properties = {
        type: {type: String},
        text: {type: String},
        value: {type: String},
        description: {type: String},
        href: {type: String},
        target: {type: String},
        notSelectable: {type: Boolean, attribute: "not-selectable"},
        _selected: {type: Boolean, attribute: 'selected', reflect: true}
    };

    static styles = css`
        :host {
            --md-list-item-one-line-container-height: 50px;
            --md-list-item-top-space: 8px;
            --md-list-item-bottom-space: 8px;
            --md-list-item-leading-space: 8px;
            --md-list-item-trailing-space: 8px;
        }

        md-list-item[selected] {
            background-color: var(--sidp-highlight);
            border-radius: 4px;
        }

        md-list-item:hover {
            border-radius: 4px;
            background-color: var(--sidp-highlight);
        }
    `;

    constructor() {
        super();
        /**
         * Définit le comportement de l'élément de liste.
         * Valeurs possibles : "button" (défaut), "link", "text"
         */
        this.type = 'button';
        /**
         * Le texte de l'élément de la liste.
         */
        this.text = '';
        /**
         * La valeur associée à l'élément de la liste.
         */
        this.value = undefined;
        /**
         * Une description associée au texte.
         */
        this.description = undefined;
        /**
         * Lien HTML quand le type est "link".
         */
        this.href = '';
        /**
         * Target pour indiquer où ouvrir le lien.
         */
        this.target = '';
        /**
         * Permet d'indiquer que l'élément n'aura pas d'indicateur de sélection.
         */
        this.notSelectable = false;
        /**
         * Permet d'indiquer que l'élément est sélectionné.
         */
        this._selected = false;
    }

    firstUpdated() {
        if (this.parentElement.selectable && !this.notSelectable) {
            this.addEventListener('click', () => this.selected = true);
        }
    }

    render() {
        return html`
            <md-list-item type="${this.type}"
                          ?selected=${this._selected}
                          href="${this.href}"
                          target="${this.target}">
                <div slot="headline">${this.text}</div>
                <slot name="start" slot="start"></slot>
                <slot name="end" slot="end"></slot>
                ${this.#renderSupportingText()}
            </md-list-item>
        `;
    }

    #renderSupportingText() {
        const slot = staticHtml`<div slot="supporting-text">${this.description}</div>`;
        return this.description ? slot : nothing;
    }

    get selected() {
        return this._selected;
    }

    /**
     * Sélectionne cet élément et émet un évènement pour l'indiquer à sidp-list.
     */
    set selected(selected) {
        this._selected = selected;
        if (selected) {
            const self = this;
            const options = {
                detail: {selectedItem: self},
                bubbles: true,
                composed: true,
            };
            this.dispatchEvent(new CustomEvent('listItemSelected', options));
        }
    }
}

customElements.define('sidp-list-item', SidpListItem);