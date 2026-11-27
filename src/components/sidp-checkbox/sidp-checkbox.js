import {css, html} from 'lit';
import '@material/web/checkbox/checkbox.js';
import {classMap} from "lit/directives/class-map.js";
import {redispatchEvent} from "@material/web/internal/events/redispatch-event.js";
import {SidpFormElement} from "../SidpFormElement.js";

export class SidpCheckbox extends SidpFormElement {

    static properties = {
        label: {type: String},
        unfocusable: {type: Boolean}
    };

    static styles = css`
        :host {
            --md-checkbox-state-layer-size: var(--sidp-checkbox-hover-ring-size, 40px);
        }
        
        md-checkbox {
            vertical-align: text-bottom;    
        }
        
        md-checkbox.sidp-checkbox--unfocusable::part(focus-ring) {
            display: none;
        }
    `;

    constructor() {
        super();
        /**
         * Libellé associé à la case à cocher.
         * @type {string}
         */
        this.label = '';
        /**
         * Permet de supprimer le focus sur la case.
         * @type {boolean}
         */
        this.unfocusable = false;
        this.showValidity = false;
        this.initialValue = this.initialValue || 'on';
    }

    get checked() {
        return this.wrapped?.checked;
    }

    set checked(checked) {
        if (this.wrapped) {
            this.wrapped.checked = checked;
            this.value = (checked && !this.indeterminate) ? this.initialValue : null;
        }
    }

    get indeterminate() {
        return this.wrapped?.indeterminate;
    }

    set indeterminate(indeterminate) {
        if (this.wrapped) {
            this.wrapped.indeterminate = indeterminate;
            this.value = (this.checked && !indeterminate) ? this.initialValue : null;
        }
    }

    get disabled() {
        return this.wrapped?.disabled;
    }

    set disabled(disabled) {
        if (this.wrapped) {
            this.wrapped.disabled = disabled;
            this.value = disabled ? null : ((this.checked && !this.indeterminate) ? this.initialValue : null);
        }
    }

    render() {
        const classes = {'sidp-checkbox--unfocusable': this.unfocusable};
        return html`
            <label>
                <md-checkbox data-checkbox
                             class="${classMap(classes)}"
                             name="${this.name}"
                             ?required=${this.required}
                             @change=${this.#handleChange}
                ></md-checkbox>
                ${this.label}
            </label>
        `;
    }

    firstUpdated(changed) {
        super.firstUpdated(changed);
        if (this.unfocusable) {
            this.blur();
        }
        this.checked = this.hasAttribute('checked');
        this.indeterminate = this.hasAttribute('indeterminate');
        this.disabled = this.hasAttribute('disabled');
    }

    formResetCallback() {
        super.formResetCallback();
        this.checked = this.hasAttribute('checked');
        this.indeterminate = this.hasAttribute('indeterminate');
    }

    get type() {
        return "checkbox";
    }

    get wrapped() {
        return this.shadowRoot?.querySelector('[data-checkbox]');
    }

    validate() {
        if (this.wrapped) {
            const valueMissing = this.required && !this.disabled && !(this.wrapped.checked && !this.wrapped.indeterminate);
            return {
                flags: {valueMissing},
                message: valueMissing ? this.wrapped.validationMessage : null,
                anchor: this.wrapped
            };
        }
        return {};
    }

    #handleChange(e) {
        this.checked = e.target.checked;
        this.indeterminate = e.target.indeterminate;
        redispatchEvent(this, e);
    }
}

customElements.define('sidp-checkbox', SidpCheckbox);