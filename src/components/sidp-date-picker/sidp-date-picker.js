import {css, html} from 'lit';
import '@material/web/icon/icon.js';
import 'app-datepicker-rtl/dist/app-datepicker.js';
import {SidpFormElement} from "../SidpFormElement.js";
import '../sidp-button/sidp-button.js';

export class SidpDatePicker extends SidpFormElement {

    static CH_DATE_PATTERN = new RegExp("^(?:31\\.(?:0[13578]|1[02])\\.|(?:29|30)\\.(?:0[13-9]|1[0-2])\\.)\\d{4}$|^29\\.02\\.(?:(?:[02468][048]|[13579][26])00|[0-9]{2}(?:(?:[02468][48]|[2468][048])|[13579][26]))$|^(?:0[1-9]|1\\d|2[0-8])\\.(?:0[1-9]|1[0-2])\\.\\d{4}$");

    static properties = {
        _pickerValue: {type: String, state: true},
        _previousValue: {type: String, state: true},
        _open: {type: Boolean, state: true},
        label: {type: String},
        min: {type: String},
        max: {type: String},
        disabledDays: {type: String, attribute: 'disabled-days'},
        firstDayOfWeek: {type: Number, attribute: 'first-day-of-week'},
        autofocus: {type: Boolean},
        error: {type: String}
    };

    static shadowRootOptions = {...SidpFormElement.shadowRootOptions, delegatesFocus: true};

    static styles = css`
        md-icon[slot="trailing-icon"] {
            cursor: pointer;
        }

        :host {
            font-family: "Roboto", sans-serif;
            --app-datepicker-accent-color: var(--sidp-primary);
        }

        .date-picker-container {
            position: absolute;
            margin: 0;
            border: 1px solid #ddd;
            border-radius: 4px;
            box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2),
            0 8px 10px 1px rgba(0, 0, 0, 0.14),
            0 3px 14px 2px rgba(0, 0, 0, 0.12);
            transform-origin: top left;
            transform: scale(var(--sidp-date-picker-scale, 1));
        }

        .date-picker-actions {
            display: flex;
            justify-content: space-between;
            padding: 9px 16px 5px;
        }

        app-datepicker::part(body) {
            border-top: 1px solid #ddd;
            border-bottom: 1px solid #ddd;
        }

        app-datepicker::part(calendar) {
            padding: 0 16px 5px;
        }

        app-datepicker::part(calendar-selector) {
            font-size: 30px;
        }

        app-datepicker::part(calendar-day) {
            outline: none;
        }

        md-outlined-text-field[data-text-field] {
            width: var(--sidp-date-picker-width, 100%);
        }
    `;

    constructor() {
        super();
        this._pickerValue = '';
        this._previousValue = '';
        this._open = false;
        this.label = '';
        this.min = "0000-01-01";
        this.max = "9999-12-31";
        this.disabledDays = '';
        this.firstDayOfWeek = 1;
        this.autofocus = false;
        this.error = '';
    }

    get textField() {
        return this.renderRoot?.querySelector('[data-text-field]');
    }

    get pickerContainer() {
        return this.renderRoot?.querySelector('.date-picker-container');
    }

    get picker() {
        return this.renderRoot?.querySelector('[data-date-picker]');
    }

    render() {
        return html`
            <md-outlined-text-field data-text-field
                                    type="text"
                                    label=${this.label}
                                    autocomplete="off"
                                    placeholder="jj.mm.aaaa"
                                    ?disabled=${this.disabled}
                                    ?required=${this.required}
                                    pattern="${SidpDatePicker.CH_DATE_PATTERN.source}"
                                    @input=${this.#handleInput}
                                    ?error=${!!this.error}
                                    error-text=${this.error}
            >
                <md-icon slot="trailing-icon" @click=${this.#toggle}>calendar_today</md-icon>
            </md-outlined-text-field>
            <div class="date-picker-container" popover @toggle="${this.#handleToggled}">
                <app-datepicker data-date-picker
                                locale="fr-CH"
                                .value="${this._pickerValue}"
                                min=${this.min}
                                max=${this.max}
                                disabledDays="${this.disabledDays}"
                                firstDayOfWeek="${this.firstDayOfWeek}"
                                @datepicker-value-updated="${this.#handlePickerValueUpdated}">
                </app-datepicker>
                <div class="date-picker-actions">
                    <sidp-button outlined icon="close" type="button" @click="${this.#handleCancel}">Annuler
                    </sidp-button>
                    <sidp-button filled icon="check" type="button" @click="${this.#handleConfirm}">Confirmer
                    </sidp-button>
                </div>
            </div>
        `;
    }

    async firstUpdated() {
        super.firstUpdated();
        this.textField.value = this.#isoToChDate(this.value);
        this.#updatePickerValueFromInput();
        if (this.autofocus) {
            this.textField.getUpdateComplete().then(() => this.textField.focus());
        }
    }

    reportValidity() {
        return this.textField.reportValidity();
    }

    formResetCallback() {
        this.textField.reset();
        super.formResetCallback();
        this.textField.value = this.#isoToChDate(this.value);
        this.#updatePickerValueFromInput()
    }

    setCustomValidity(errorMessage) {
        // on surcharge la méthode pour appeler le setCustomValidity() sur le composant wrappé
        super.setCustomValidity(errorMessage);
        this.textField.setCustomValidity(errorMessage);
    }

    validate() {
        if (this.renderRoot && this.textField) {
            let validity = '';
            if (this.value) {
                if (this.min && (new Date(this.value) < new Date(this.min))) {
                    validity = 'La date minimale autorisée est le ' + this.#isoToChDate(this.min);
                }
                if (this.max && (new Date(this.value) > new Date(this.max))) {
                    validity = 'La date maximale autorisée est le ' + this.#isoToChDate(this.max);
                }
            }
            this.setCustomValidity(validity);
            return {
                flags: this.textField.validity,
                message: this.textField.validationMessage,
                anchor: this.textField,
            };
        }
        return {};
    }

    /**
     * Affiche le picker.
     */
    #show() {
        this.pickerContainer.showPopover();
        // place le picker sous le textfield
        const textFieldRect = this.textField.getBoundingClientRect();
        this.pickerContainer.style.top = `${textFieldRect.bottom}px`;
        this.pickerContainer.style.left = `${textFieldRect.left}px`;
    }

    /**
     * Cache le picker.
     */
    #hide() {
        this.pickerContainer.hidePopover();
    }

    #toggle() {
        if (this._open) {
            this.#hide();
        } else {
            if (!this.textField?.value || this.validity.valid) {
                this.#show();
            } else {
                this.showValidity = true;
                this.reportValidity();
            }
        }
    }

    /**
     * Permet de mettre à jour la propriété {@linkcode _open} quand le popover est toggle.
     * @param e évènement {@linkcode ToggleEvent}
     */
    #handleToggled(e) {
        this._open = e.newState === 'open';
        if (!this._open) {
            this.#handleCancel();
        }
    }

    /**
     * Met à jour la valeur du app-datepicker à partir de la valeur du textfield.
     */
    #updatePickerValueFromInput() {
        if (this.value) {
            this._pickerValue = this.value;
        } else {
            this._pickerValue = '';
        }
        this._previousValue = this._pickerValue;
    }

    /**
     * Permet de gérer l'évènement "input" sur le textfield.
     * @param e l'évènement "input"
     */
    #handleInput(e) {
        this.#hide();
        if (!e.inputType.startsWith('delete')) {
            let initialCaretPosition = this.textField.selectionStart;
            let value = this.textField.value;
            if ((value.length > 10 || !/[0-9.\/\-]/.test(value[initialCaretPosition - 1])) && e.inputType !== 'insertFromPaste') {
                this.textField.value = value.substring(0, initialCaretPosition - 1) + value.substring(initialCaretPosition);
                this.textField.setSelectionRange(initialCaretPosition - 1, initialCaretPosition - 1);
            } else {
                const parts = value.split('.');
                const caretPart = value.substring(0, initialCaretPosition).replace(/[^.]/g, '').length;
                if (parts.length !== 3 || initialCaretPosition >= value.length || parts[caretPart].length > 1) {
                    if (/[.\/\-]/.test(value[initialCaretPosition - 1])) {
                        if (value.length === 2) {
                            value = '0' + value;
                            initialCaretPosition++;
                        } else if (value.length === 5) {
                            value = value.substring(0, initialCaretPosition - 2) + '0' + value.substring(initialCaretPosition - 2);
                            initialCaretPosition++;
                        }
                    }
                    let caretPosition = initialCaretPosition;
                    let v = '';
                    for (let i = 0; i < value.length; i++) {
                        const c = value[i];
                        if (/[0-9]/.test(c)) {
                            v += c;
                        } else if (/[\/\-.]/.test(c) && (v.length === 2 || v.length === 5)) {
                            v += '.';
                        } else if (i < initialCaretPosition) {
                            caretPosition--;
                        }
                        if ((v.length === 3 || v.length === 6) && v[v.length - 1] !== '.') {
                            v = v.substring(0, v.length - 1) + '.' + v.substring(v.length - 1);
                            if (i < initialCaretPosition) {
                                caretPosition++;
                            }
                        }
                        if (v.length === 10) {
                            break;
                        }
                    }
                    this.textField.value = v;
                    this.textField.setSelectionRange(caretPosition, caretPosition);
                }
            }
        }
        if (SidpDatePicker.CH_DATE_PATTERN.test(this.textField.value)) {
            this.value = this.#chToIsoDate(this.textField.value);
        } else {
            this.value = '';
        }
        this.#updatePickerValueFromInput();
    }

    #chToIsoDate(date) {
        if (date) {
            const day = date.slice(0, 2);
            const month = date.slice(3, 5);
            const year = date.slice(6, 10);
            return `${year}-${month}-${day}`;
        }
        return '';
    }

    #isoToChDate(date) {
        if (date) {
            try {
                return new Intl.DateTimeFormat('fr-CH').format(new Date(date));
            } catch (e) {
                console.error(e.message);
            }
        }
        return '';
    }

    /**
     * Permet de gérer l'évènement "datepicker-value-updated" de mise à jour de la date sélectionnée dans le picker.
     */
    #handlePickerValueUpdated(e) {
        this._pickerValue = e.detail.value;
    }

    /**
     * Gère le clic sur le bouton "Annuler" et la fermeture du picker sans utiliser ce bouton.
     */
    #handleCancel() {
        if (this._pickerValue !== this._previousValue) {
            this._pickerValue = this._previousValue;
            this.#updateValue();
        }
        this.#hide();
    }

    /**
     * Gère le clic sur le bouton "Confirmer".
     */
    #handleConfirm() {
        this._pickerValue = this.picker.value;
        this._previousValue = this._pickerValue;
        this.#updateValue();
        this.#hide();
    }

    #updateValue() {
        this.value = this._pickerValue;
        this.textField.value = this.#isoToChDate(this.value);
    }
}

customElements.define('sidp-date-picker', SidpDatePicker);