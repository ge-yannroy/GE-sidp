import {css, html, LitElement} from 'lit';
import {classMap} from 'lit/directives/class-map.js';
import {normalizeString} from "../../util/string-utils.js";

export class SidpComboboxOption extends LitElement {

    static properties = {
        /**
         * La valeur de l'option.
         */
        value: {type: String},
        /**
         * Permet d'indiquer que l'option est sélectionnée (visuellement).
         */
        active: {type: Boolean, attribute: false},
        /**
         * Permet d'indiquer que l'option est sélectionnée.
         */
        selected: {type: Boolean}
    };

    static styles = css`
        .sidp-combobox-option {
            padding: min(1.5em, 16px);
            cursor: pointer;
            background-color: #fff;
        }

        .sidp-combobox-option--active {
            background-color: #e9e9e9;
        }

        .sidp-combobox-option--selected {
            background-color: var(--sidp-background);
            color: var(--sidp-on-background);
        }
    `;

    constructor() {
        super();
        this.value = '';
        /**
         * Le texte affiché par l'option.
         * @type {string}
         */
        this.text = '';
        this.textNormalized = '';
        this.active = false;
        this.selected = false;
        this.addEventListener('click', this.#handleClick);
        this.addEventListener('mouseover', this.#handleMouseOver);
        this.addEventListener('mouseout', () => this.setInactive());
    }

    firstUpdated() {
        const slot = this.renderRoot.querySelector('slot');
        const childNodes = slot.assignedNodes({flatten: true});
        // récupère le texte de l'option, situé dans le slot
        this.text = childNodes.map(node => {
            return node.textContent ? node.textContent : '';
        }).join('');
        this.textNormalized = normalizeString(this.text);
        if (this.hasAttribute('selected')) {
            setTimeout(() => this.click());
        }
    }

    render() {
        const classes = {
            'sidp-combobox-option--active': this.active,
            'sidp-combobox-option--selected': this.selected
        };
        return html`
            <div class="sidp-combobox-option ${classMap(classes)}">
                <slot></slot>
            </div>
        `;
    }

    setActive() {
        this.active = true;
    }

    setInactive() {
        this.active = false;
    }

    /**
     * Callback utilisé sur l'évènement "mouseover" sur ce composant.
     *
     * Dispatch un CustomEvent "option-set-active" qui remonte le Shadow DOM
     * et sort du composant pour être catch par le composant parent.
     * @private
     */
    #handleMouseOver() {
        const {value, text} = this;
        this.dispatchEvent(new CustomEvent('option-set-active', {
            detail: {value, text},
            bubbles: true,
            composed: true
        }));
    }

    /**
     * Callback utilisé sur l'évènement "click" sur ce composant.
     *
     * Dispatch un CustomEvent "option-selected" qui remonte le Shadow DOM
     * et sort du composant pour être catch par le composant parent.
     * @private
     */
    #handleClick() {
        const {value, text} = this;
        this.dispatchEvent(new CustomEvent('option-selected', {
            detail: {value, text},
            bubbles: true,
            composed: true,
        }));
    }
}

customElements.define('sidp-combobox-option', SidpComboboxOption);