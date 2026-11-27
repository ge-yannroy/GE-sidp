import {css, html, nothing} from 'lit';
import {SidpComboboxOption} from './sidp-combobox-option.js';
import '../sidp-text-field/sidp-text-field.js';
import {SidpFormElement} from "../SidpFormElement.js";
import {normalizeString} from "../../util/string-utils.js";

const TAB = 9;
const ENTER = 13;
const ESCAPE = 27;
const ARROW_UP = 38;
const ARROW_DOWN = 40;

export class SidpCombobox extends SidpFormElement {

    static properties = {
        /**
         * Les options déclarées dans le DOM.
         * @type {[SidpComboboxOption]}
         * @private
         */
        _option: {type: Array, state: true},
        /**
         * L'index de parcours des options.
         * @type {number}
         * @private
         */
        _currentFocus: {type: Number, state: true},
        /**
         * Le libellé du champ texte.
         */
        label: {type: String},
        /**
         * Le placeholder du champ texte.
         */
        placeholder: {type: String},
        /**
         * Pour ouvrir/fermer la liste des options.
         */
        open: {type: Boolean, attribute: false},
        /**
         * Permet de saisir librement du texte qui n'est pas dans la liste des options.
         */
        allowFreeInput: {type: Boolean, attribute: 'allow-free-input'},
        /**
         * Indique si une valeur (sélection ou saisie libre) est obligatoire.
         */
        requiredWithFreeInput: {type: Boolean, attribute: 'required-with-free-input'},
        /**
         * Le nombre maximum de caractères saisissables.
         */
        maxLength: {type: Number}
    };

    static styles = css`
        :host {
            font-family: "Roboto", sans-serif;
        }

        [data-text-field] {
            width: var(--sidp-combobox-width);
            --md-filled-field-container-color: var(--sidp-background);
        }

        .sidp-combobox-items {
            padding: 8px 0;
            box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2),
            0 8px 10px 1px rgba(0, 0, 0, 0.14),
            0 3px 14px 2px rgba(0, 0, 0, 0.12);
            border-radius: 0 0 4px 4px;
            position: absolute;
            margin: 0;
            border: none;
            max-height: 300px;
            overflow-y: auto;
        }
    `;

    constructor() {
        super();
        this._options = [];
        this._currentFocus = -1;
        this.label = 'Libellé par défaut';
        this.placeholder = '';
        this.open = false;
        this.allowFreeInput = false;
        this.requiredWithFreeInput = false;
        this.maxLength = null;
        document.addEventListener('mouseup', e => {
            const target = e.target;
            if (target !== this && !this._options.includes(target)) {
                this.#close();
            }
        });
    }

    get textField() {
        return this.renderRoot?.querySelector('[data-text-field]');
    }

    get itemsDiv() {
        return this.renderRoot?.querySelector('.sidp-combobox-items');
    }

    firstUpdated(changed) {
        super.firstUpdated(changed);
        this.label += this.required ? '*' : '';
        const slot = this.renderRoot?.querySelector('slot');
        slot?.assignedNodes({flatten: true})?.forEach(node => {
            if (node instanceof SidpComboboxOption) {
                this._options.push(node);
            }
        });
    }

    render() {
        return html`
            <md-outlined-text-field data-text-field
                                    autocomplete="off"
                                    label="${this.label}"
                                    placeholder="${this.placeholder}"
                                    maxLength=${this.maxLength || nothing}
                                    ?disabled=${this.disabled}
                                    @focus="${this.#openAndFilterOptions}"
                                    @click="${this.#openAndFilterOptions}"
                                    @keydown="${this.#handleKeyDown}"
                                    @input="${this.#handleInput}"
                                    @blur="${this.#handleBlur}"
            ></md-outlined-text-field>
            <div class="sidp-combobox-items"
                 popover
                 @option-set-active="${this.#handleOptionSetActive}"
                 @option-selected="${this.#handleOptionSelected}"
            >
                <slot></slot>
            </div>
        `;
    }

    formResetCallback() {
        super.formResetCallback();
        this.textField.reset();
        this._options.forEach(option => {
            option.selected = option.hasAttribute('selected');
        });
        let optionSelected = this._options.filter(option => option.selected);
        let value = '';
        let text = '';
        let currentFocus = -1;
        if (optionSelected.length > 0) {
            optionSelected = optionSelected[0];
            value = optionSelected.value;
            text = optionSelected.text;
            currentFocus = this._options.indexOf(optionSelected);
        }
        this.textField.value = text;
        this.value = value; // reset la valeur du combobox
        this._currentFocus = currentFocus; // reset du focus courant
        this.textField.error = false;
        this.textField.errorText = '';
    }

    reportValidity() {
        const valid = this.internals.validity.valid;
        if (this.textField) {
            this.textField.error = !valid;
            this.textField.errorText = valid ? '' : this.internals.validationMessage;
        }
        return valid;
    }

    setCustomValidity(errorMessage) {
        // on surcharge la méthode pour aller le setCustomValidity() sur le composant wrappé
        super.setCustomValidity(errorMessage);
        if (this.textField) {
            this.textField.setCustomValidity(errorMessage);
        }
    }

    validate() {
        // Si le champ est requis (standard ou avec saisie libre)
        if ((this.required || this.requiredWithFreeInput) && !this.textField?.value) {
            this.setCustomValidity('Veuillez sélectionner une option ou saisir une valeur.');
            return {
                valid: false,
                valueMissing: true
            };
        } else if (this.required && !this.value) {
            // Si le champ est requis standard (sans saisie libre) et qu'aucune option n'est sélectionnée
            this.setCustomValidity('Veuillez sélectionner une option.');
            return {
                valid: false,
                valueMissing: true
            };
        } else {
            this.setCustomValidity('');
            return {
                valid: true
            };
        }
    }

    #open() {
        this.open = true;
        this.itemsDiv.showPopover();
        // place la liste sous le textfield et lui donne la même width
        const textFieldRect = this.textField.field.getBoundingClientRect();
        this.itemsDiv.style.top = textFieldRect.bottom + 'px';
        this.itemsDiv.style.left = textFieldRect.left + 'px';
        this.itemsDiv.style.width = textFieldRect.width + 'px';
    }

    #close() {
        this.open = false;
        if (this.renderRoot) {
            this.renderRoot.querySelector('.sidp-combobox-items').hidePopover();
        }
        const textFieldValue = this.textField?.value;
        if (!this.value && textFieldValue) {
            // Recherche d'une option correspondante
            const matchingOption = this._options.find(option =>
                    normalizeString(option.text.toLowerCase()) === normalizeString(textFieldValue.toLowerCase())
            );

            if (matchingOption) {
                matchingOption.click();
            } else if (this.allowFreeInput || this.requiredWithFreeInput) {
                // Si aucune option ne correspond mais que la saisie libre est autorisée
                this.value = textFieldValue;
                this.#dispatchChangeEvent({
                    value: textFieldValue,
                    freeInput: true
                });
            } else if (!this.value) {
                // Si la saisie libre n'est pas autorisée et qu'aucune option n'est sélectionnée,
                // on efface le champ texte
                this.textField.value = '';
            }
        }
    }

    /**
     * Gère l'événement de perte de focus du champ texte
     * @private
     */
    #handleBlur(e) {
        // On laisse un peu de temps pour que les événements de clic sur les options soient traités
        setTimeout(() => {
            if (!this.open) {
                return;
            }

            const textFieldValue = this.textField?.value;
            if ((this.allowFreeInput || this.requiredWithFreeInput) && textFieldValue && !this.value) {
                this.value = textFieldValue;
                this.#dispatchChangeEvent({
                    value: textFieldValue,
                    freeInput: true
                });
            }
            this.#close();
        }, 200);
    }

    /**
     * Ouvre la liste des options et filtre ces dernières
     * en fonction de la valeur actuelle du champ texte.
     * @private
     */
    #openAndFilterOptions() {
        this.#open();
        this.#filterOptions(this.textField.value);
    }

    /**
     * Callback utilisé sur l'évènement custom "option-set-active" déclenché par le mouseover ou
     * le parcours (via arrow keys) des options pour activer l'option actuellement parcourue.
     * @param e le CustomEvent "optionSetActive"
     * @private
     */
    #handleOptionSetActive(e) {
        e.stopPropagation();
        const {text, value} = e.detail;
        this._currentFocus = this._options.findIndex(o => o.value === value && o.text === text);
        this.#setActiveOption();
    }

    /**
     * Callback utilisé sur l'évènement custom "option-selected" déclenché par le clic sur une option
     * pour sélectionner l'option sur laquelle un clic a été effectué.
     * @param e le CustomEvent "optionSelected"
     * @private
     */
    #handleOptionSelected(e) {
        e.stopPropagation();
        const {text, value} = e.detail;
        this.textField.value = text;
        this.value = value;
        this._options.forEach(option => {
            option.setInactive();
            option.selected = option.value === value && option.text === text;
        });
        this.#close();

        this.#dispatchChangeEvent({
            value: value,
            text: text,
            freeInput: false
        });
    }

    /**
     * Callback utilisé sur l'évènement "keydown" déclenché sur le champ texte.
     * @param e l'évènement "keydown"
     * @private
     */
    #handleKeyDown(e) {
        let openAutocomplete = true;
        const keyCode = e.keyCode;
        if (keyCode === ARROW_DOWN) {
            // si la flèche BAS est appuyée, augmente le focus courant
            this._currentFocus++;
            // et active l'option parcourue
            this.#setActiveOption(keyCode);
        } else if (keyCode === ARROW_UP) {
            // si la flèche HAUT est appuyée, diminue le focus courant
            this._currentFocus--;
            // et active l'option parcourue
            this.#setActiveOption(keyCode);
        } else if (keyCode === ENTER) {
            // si la touche ENTRÉE est appuyée, empêche le formulaire de se soumettre
            e.preventDefault();
            if (this._currentFocus > -1) {
                // et simule un clic sur l'option active pour déclencher la sélection
                this._options[this._currentFocus].click();
            } else if ((this.allowFreeInput || this.requiredWithFreeInput) && this.textField.value.trim()) {
                // Si aucune option n'est sélectionnée mais que la saisie libre est autorisée
                this.value = this.textField.value;
                this.#dispatchChangeEvent({
                    value: this.textField.value,
                    freeInput: true
                });
                this.#close();
            }
            openAutocomplete = false;
        } else if (keyCode === TAB || keyCode === ESCAPE) {
            // on ferme l'autocomplete si on presse sur Tab ou Esc
            this.#close();
            openAutocomplete = false;
        } else {
            openAutocomplete = false; // pour ne pas ouvrir l'autocomplete sur toutes les touches
        }
        if (openAutocomplete && !this.open) {
            this.#openAndFilterOptions();
        }
    }

    /**
     * Callback utilisé à la saisie dans le champ texte pour filtrer les options qui correspondent à la saisie.
     * @param e l'évènement "input"
     * @private
     */
    #handleInput(e) {
        const currentTextFieldValue = e.currentTarget.value;
        this.value = ''; // reset la valeur du combobox
        this._currentFocus = -1; // reset du focus courant
        // désactiver et désélectionner toutes les options
        this._options.forEach(option => {
            option.setInactive();
            option.selected = false;
        });
        // filtrer les options selon la saisie
        this.#filterOptions(currentTextFieldValue);
    }

    #setActiveOption(keyCode) {
        this.#setInactiveOptions();
        const activeOption = this.#findNextValidOption(keyCode);
        if (activeOption) {
            activeOption.setActive();
            // scroll pour s'assurer que l'option active est toujours visible
            activeOption.scrollIntoView({behavior: 'smooth', block: 'nearest', inline: 'nearest'});
        }
    }

    #setInactiveOptions() {
        this._options.forEach(option => option.setInactive());
    }

    /**
     * Cherche la prochaine option valide : qui n'est pas hidden.
     * @param keyCode la touche pressée, pour savoir si on doit incrémenter ou décrémenter la focus courant
     * @returns {SidpComboboxOption} l'option valide
     * @private
     */
    #findNextValidOption(keyCode) {
        if (this._currentFocus >= this._options.length) {
            // on retourne en haut de la liste si on a atteint la dernière option
            this._currentFocus = 0;
        }
        if (this._currentFocus < 0) {
            // on retourne en bas de la liste si on a atteint la première option
            this._currentFocus = (this._options.length - 1);
        }
        const validOption = this._options[this._currentFocus];
        if (!validOption.hidden) {
            return validOption;
        }
        // l'option parcourue est hidden, on cherche donc la prochaine qui ne l'est pas
        if (keyCode === ARROW_UP) {
            this._currentFocus--;
        } else {
            this._currentFocus++;
        }
        return this.#findNextValidOption(keyCode);
    }

    #filterOptions(currentInputText) {
        const normalizedInputText = normalizeString(currentInputText);
        const filteredOptions = this._options.filter(option => {
            if (!normalizedInputText) {
                return true;
            }
            const regex = new RegExp('^.*' + normalizedInputText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + '.*$', 'gi');
            return regex.test(option.textNormalized);
        });
        let optionHiddenCount = 0;
        this._options.forEach(option => {
            const optionPredicate = o => o.value === option.value && o.text === option.text;
            const filteredIndex = filteredOptions.findIndex(optionPredicate);
            option.hidden = filteredIndex === -1;
            if (option.hidden) {
                optionHiddenCount++;
            }
        });
        if (optionHiddenCount === this._options.length) {
            if (!this.allowFreeInput && !this.requiredWithFreeInput) {
                this.#close(); // cache la liste des options si aucune ne correspond à la saisie
            }
        } else {
            this.#open(); // afin d'éviter de rester fermé après avoir effacé toutes les lettres du champ texte
        }
    }

    #dispatchChangeEvent(detail) {
        this.dispatchEvent(new CustomEvent('change', {
            detail: detail,
            bubbles: true,
            composed: true
        }));
    }
}

customElements.define('sidp-combobox', SidpCombobox);