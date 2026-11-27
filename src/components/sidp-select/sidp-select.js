import {css} from "lit";
import {html as staticHtml, literal} from 'lit/static-html.js';
import '@material/web/select/outlined-select.js';
import '@material/web/select/filled-select.js';
import './sidp-select-option.js'
import {SidpFormElement} from "../SidpFormElement.js";
import {redispatchEvent} from "@material/web/internal/events/redispatch-event.js";

export class SidpSelect extends SidpFormElement {

    static properties = {
        outlined: {type: Boolean},
        filled: {type: Boolean},
        label: {type: String},
        error: {type: String},
        supportingText: {type: String, attribute: 'supporting-text'}
    };

    static styles = css`
        :host {
            --md-outlined-select-text-field-input-text-line-height: var(--sidp-select-height, 1.5rem);
        }

        [data-select] {
            width: var(--sidp-select-width);
            min-width: min(var(--sidp-select-width, 210px), 100%);
            --md-filled-field-container-color: var(--sidp-background);
        }
    `;

    constructor() {
        super();
        this.outlined = false;
        this.filled = false;
        this.label = '';
        this.error = '';
        this.supportingText = '';
    }

    get field() {
        return this.renderRoot.querySelector('[data-select]');
    }

    render() {
        const variant = (this.outlined || !(this.filled ^ this.outlined))
                ? literal`md-outlined-select` : literal`md-filled-select`;
        return staticHtml`
            <${variant}
              data-select
              quick="true"
              label=${this.label}
              ?required=${this.required}
              ?disabled=${this.disabled}
              ?error=${!!this.error}
              error-text=${this.error}
              supporting-text=${this.supportingText}
              @change="${this.#handleChange}"
            >
                <slot></slot>
            </${variant}>
        `;
    }

    firstUpdated(changedProperties) {
        super.firstUpdated(changedProperties);
        this.#syncValue();
    }

    formResetCallback() {
        this.field.reset();
        this.#syncValue();
        super.formResetCallback();
    }

    reportValidity() {
        return this.field.reportValidity();
    }

    setCustomValidity(errorMessage) {
        // on surcharge la méthode pour aller le setCustomValidity() sur le composant wrappé
        super.setCustomValidity(errorMessage);
        this.field.setCustomValidity(errorMessage);
    }

    validate() {
        if (this.renderRoot) {
            return {flags: this.field.validity, message: this.field.validationMessage, anchor: this.field};
        }
        return {};
    }

    #handleChange(e) {
        this.value = e.target.value;
        redispatchEvent(this, e);
    }

    #syncValue() {
        // à l'appel de cette fonction, l'option par défaut n'est pas encore sélectionnée par le composant md-select...
        setTimeout(() => this.value = this.field.value, 100);
    }
}

customElements.define('sidp-select', SidpSelect);