import {css, nothing} from 'lit';
import {html as staticHtml, literal} from 'lit/static-html.js';
import '@material/web/textfield/filled-text-field.js';
import '@material/web/textfield/outlined-text-field.js';
import '@material/web/icon/icon.js';
import {SidpFormElement} from "../SidpFormElement.js";

export class SidpTextField extends SidpFormElement {

    static shadowRootOptions = {...SidpFormElement.shadowRootOptions, delegatesFocus: true};

    static styles = [
        css`
            [data-text-field] {
                --md-filled-field-container-color: var(--sidp-background);
                width: var(--sidp-text-field-width);
                height: var(--sidp-text-field-height);
                --md-outlined-field-top-space: var(--sidp-text-field-top-space, 16px);
                --md-outlined-field-bottom-space: var(--sidp-text-field-bottom-space, 16px);
            }
        `
    ];

    static properties = {
        filled: {type: Boolean},
        outlined: {type: Boolean},
        type: {type: String},
        label: {type: String},
        showSteppers: {type: Boolean, attribute: 'show-steppers'},
        autocomplete: {type: String},
        placeholder: {type: String},
        supportingText: {type: String, attribute: 'supporting-text'},
        prefixText: {type: String, attribute: 'prefix-text'},
        suffixText: {type: String, attribute: 'suffix-text'},
        leadingIcon: {type: String, attribute: 'leading-icon'},
        trailingIcon: {type: String, attribute: 'trailing-icon'},
        min: {type: Number},
        max: {type: Number},
        minLength: {type: Number},
        maxLength: {type: Number},
        pattern: {type: String},
        autofocus: {type: Boolean},
        error: {type: String},
        rows: {type: Number},  // seulement pour le type "textarea",
        step: {type: String},
        readonly: {type: Boolean}
    };

    constructor() {
        super();
        this.filled = false;
        this.outlined = false;
        /**
         * Le type de champ. Supporte la plupart des types proposés par <input> :
         * <ul>
         *     <li>`text` (par défaut)</li>
         *     <li>`textarea`</li>
         *     <li>`email`</li>
         *     <li>`number`</li>
         *     <li>`password`</li>
         *     <li>`search`</li>
         *     <li>`tel`</li>
         *     <li>`url`</li>
         *     <li>`time`</li>
         * </ul>
         * Supporte également le type custom `integer` pour des nombres entiers uniquement
         * (supprime les opérateurs et signes mathématiques comme exponentiel).
         * Ainsi que les types "avs" pour un numéro AVS Suisse, "tel_ch" pour un numéro de téléphone Suisse,
         * "tel_fr" pour un numéro de téléphone Français et "iban_ch" pour un iban Suisse
         * @type {string}
         */
        this.type = 'text';
        this.label = '';
        this.showSteppers = false;
        this.autocomplete = 'off';
        this.placeholder = '';
        this.supportingText = '';
        this.prefixText = '';
        this.suffixText = '';
        this.leadingIcon = null;
        this.trailingIcon = null;
        this.min = null;
        this.max = null;
        this.minLength = null;
        this.maxLength = null;
        this.pattern = '';
        this.autofocus = false;
        this.error = '';
        this.rows = 2;
        this.readonly = false;
        this.step = '1';
    }

    render() {
        const variant = (this.outlined || !(this.filled ^ this.outlined))
                ? literal`md-outlined-text-field` : literal`md-filled-text-field`;
        return staticHtml`
            <${variant} data-text-field
                        type=${this.#getNativeType()}
                        label=${this.label}
                        ?no-spinner=${!this.showSteppers}
                        autocomplete=${this.autocomplete}
                        placeholder=${this.placeholder}
                        supporting-text=${this.supportingText}
                        prefix-text=${this.#getPrefixText()}
                        suffix-text=${this.suffixText}
                        ?disabled=${this.disabled}
                        ?required=${this.required}
                        ?readonly=${this.readonly}
                        min=${this.min ? this.min : nothing}
                        max=${this.max ? this.max : nothing}
                        minLength=${this.minLength || nothing}
                        maxLength=${this.maxLength || nothing}
                        pattern=${this.pattern}
                        ?error=${!!this.error}
                        error-text=${this.error}
                        @input=${this.#handleInput}
                        rows="${this.rows}"
                        step=${this.step || nothing}
            >
              ${this.#renderLeadingIcon()}
              ${this.#renderTrailingIcon()}
            </${variant}>
        `;
    }

    firstUpdated(changed) {
        super.firstUpdated(changed);

        this.field.value = this.#formatValueByType(this.value);
        if (this.autofocus) {
            this.field.getUpdateComplete().then(() => this.field.focus());
        }
    }

    update(changedProperties) {
        super.update(changedProperties);
        this.field.value = this.#formatValueByType(this.value);
    }

    get field() {
        return this.renderRoot.querySelector('[data-text-field]');
    }

    formResetCallback() {
        this.field.reset();
        this.field.value = this.initialValue;
        super.formResetCallback();
    }

    reportValidity() {
        return this.field.reportValidity();
    }

    setCustomValidity(errorMessage) {
        // on surcharge la méthode pour appeler le setCustomValidity() sur le composant wrappé
        super.setCustomValidity(errorMessage);
        this.field?.setCustomValidity(errorMessage);
    }

    validate() {
        if (this.renderRoot && this.field) {
            let validity = '';
            if (this.type === 'integer' && this.value) {
                if (this.min && this.value < this.min) {
                    validity = `La valeur doit être supérieure ou égale à ${this.min}`;
                }
                if (this.max && this.value > this.max) {
                    validity = `La valeur doit être inférieure ou égale à ${this.max}`;
                }

            } else if (this.type === 'avs' && this.value) {
                validity = this.#checkValidAvs();

            } else if ((this.type === 'tel_ch' || this.type === 'tel_fr') && this.value) {
                validity = this.#checkValidTel();
            } else if (this.type === 'iban_ch' && this.value) {
                validity = this.#checkValidIbanCH();
            } else if (this.type === 'time' && this.value) {
                validity = this.#checkValidTime();
            }

            this.setCustomValidity(validity);
            return {
                flags: this.field.validity,
                message: this.field.validationMessage,
                anchor: this.field
            };
        }
        return {};
    }

    #handleInput(e) {
        const input = e.target;
        const rawValue = input.value;

        if (['integer', 'avs', 'tel_ch', 'tel_fr', 'iban_ch', 'time'].includes(this.type)) {
            const forbiddenCharsRegExp = (['iban_ch'].includes(this.type)) ? /[^a-zA-Z0-9]/g : /\D/g;

            let allowedChars = rawValue.replace(forbiddenCharsRegExp, '').toUpperCase();
            const maxDigits = this.#getTypeMaxDigits();

            if (allowedChars.length > maxDigits) {
                allowedChars = allowedChars.slice(0, maxDigits);
                this.field.value = this.#formatInputByType(allowedChars);
                this.value = this.#valueByType(allowedChars);
                const pos = input.value.length;
                input.setSelectionRange(pos, pos);
                return;
            }

            const oldStart = input.selectionStart ?? rawValue.length;
            const oldDigitsBeforeCursor = rawValue
                    .slice(0, oldStart)
                    .replace(forbiddenCharsRegExp, '').length;

            const formatted = this.#formatInputByType(allowedChars);

            let newCursorPos = formatted.length;
            let digitsCount = 0;
            for (let i = 0; i < formatted.length; i++) {
                if (/\d/.test(formatted[i])) {
                    digitsCount++;
                    if (digitsCount === oldDigitsBeforeCursor) {
                        newCursorPos = i + 1;
                        break;
                    }
                }
            }

            input.setSelectionRange(newCursorPos, newCursorPos);
            this.field.value = formatted;
            this.value = this.#valueByType(allowedChars);

        } else {
            this.field.value = rawValue;
            this.value = rawValue;
        }
    }

    #renderLeadingIcon() {
        const slot = staticHtml`<md-icon slot="leading-icon">${this.leadingIcon}</md-icon>`;
        return this.leadingIcon ? slot : nothing;
    }

    #renderTrailingIcon() {
        const slot = staticHtml`<md-icon slot="trailing-icon">${this.trailingIcon || 'error'}</md-icon>`;
        return this.trailingIcon || this.error ? slot : nothing;
    }

    #getPrefixText() {
        if (this.type === "avs") {
            return "756.";
        }
        if (this.type === "tel_ch") {
            return "+41 (0)";
        }
        if (this.type === "tel_fr") {
            return "+33 (0)";
        }
        if (this.type === "iban_ch") {
            return "CH";
        }
        return this.prefixText;
    }

    #getNativeType() {
        switch (this.type) {
            case 'integer':
            case 'avs':
            case 'tel_ch':
            case 'tel_fr':
            case 'iban_ch':
            case 'time':
                return 'text';
            default:
                return this.type;
        }
    }

    #getTypeMaxDigits() {
        switch (this.type) {
            case 'avs':
                return 10
            case 'tel_ch':
            case 'tel_fr':
                return 9;
            case 'iban_ch':
                return 19;
            case 'time':
                return 4;
            default:
                return Infinity;
        }
    }

    #formatValueByType(rawValue) {
        if (['avs', 'tel_ch', 'tel_fr'].includes(this.type)) {
            return this.#formatInputByType(rawValue.substring(3));
        } else if (['iban_ch'].includes(this.type)) {
            return this.#formatInputByType(rawValue.substring(2));
        } else if (['time'].includes(this.type)) {
            return this.#formatInputByType(rawValue.replace(/\D/g, ''));
        }
        return rawValue;
    }

    #formatInputByType(input) {
        if (this.type === 'avs') return this.#formatDigits(input, [4, 4, 2]);
        if (this.type === 'tel_ch') return this.#formatDigits(input, [2, 3, 2, 2]);
        if (this.type === 'tel_fr') return this.#formatDigits(input, [1, 2, 2, 2, 2]);
        if (this.type === 'iban_ch') return this.#formatDigits(input, [2, 4, 4, 4, 4, 1], ' ');
        if (this.type === 'time') return this.#formatDigits(input, [2, 2], ':');
        return input;
    }

    #formatDigits(rawValue, sizes, separator = '.') {
        let pos = 0;
        return sizes
                .map(size => rawValue.slice(pos, pos += size))
                .filter(Boolean)
                .join(separator);
    }

    #valueByType(rawValue) {
        if (this.type === 'avs' && rawValue) return `756${rawValue}`;
        if (this.type === 'tel_ch' && rawValue) return `+41${rawValue}`;
        if (this.type === 'tel_fr' && rawValue) return `+33${rawValue}`;
        if (this.type === 'iban_ch' && rawValue) return `CH${rawValue}`;
        if (this.type === 'time' && rawValue) return this.#formatInputByType(rawValue);
        return rawValue;
    }

    #checkValidAvs() {
        const digits = this.value.replace(/\D/g, '');
        if (digits.length < 13) {
            return "Le N° AVS doit comporter 13 chiffres"
        }

        // Calcul de la clé de contrôle (EAN-13) sur les 12 premiers chiffres
        let sum = 0;
        for (let i = 11; i >= 0; i--) {
            let factor = (11 - i) % 2 === 0 ? 3 : 1;
            sum += parseInt(digits[i]) * factor;
        }
        const checkDigit = (10 - (sum % 10)) % 10;
        const givenCheckDigit = parseInt(digits[12], 10);

        if (checkDigit !== givenCheckDigit) {
            return 'Veuillez saisir une valeur valide';
        }
        return '';
    }

    #checkValidIbanCH() {
        const iban = this.value;
        const chars = iban.replace(/[^a-zA-Z0-9]/g, '');
        if (chars.length !== 21) {
            return "L'IBAN doit comporter 21 caractères"
        }

        const checksum = parseInt(iban.slice(2, 4));
        const countryCode = iban.slice(0, 2);
        const formattedWithChars = `${iban.slice(4)}${countryCode}00`;
        const formattedAsNumbers = formattedWithChars.replace(/[A-Z]/g, function (letter) {
            return letter.charCodeAt(0) - 55;
        });
        const rest = this.#modulo97(formattedAsNumbers);

        if (98 - rest !== checksum) {
            return "Veuillez saisir une valeur valide";
        }
    }

    #checkValidTime() {
        const digits = this.value.replace(/\D/g, '');

        if (digits.length !== 4) {
            return "L'heure doit être au format HH:mm";
        }

        const hours = parseInt(digits.slice(0, 2), 10);
        const minutes = parseInt(digits.slice(2, 4), 10);

        if (hours > 23 || minutes > 59) {
            return "Veuillez saisir une heure valide";
        }
    }

    #modulo97(input) {
        while (input.length > 2) {
            const fragment = input.slice(0, 6);
            input = (parseInt(fragment) % 97) + input.slice(fragment.length);
        }
        return parseInt(input) % 97;
    }

    #checkValidTel() {
        const digits = this.value.replace(/\D/g, '');
        if (digits.length < 11) {
            return "Le numéro doit comporter 9 chiffres"
        }
        if (digits.slice(2, 3) === '0') {
            return "Le numéro ne doit pas commencer par \"0\""
        }
    }
}

customElements.define('sidp-text-field', SidpTextField);
