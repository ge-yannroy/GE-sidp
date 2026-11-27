import {SidpFormElement} from "../SidpFormElement.js";
import {css, html, nothing} from "lit";
import {redispatchEvent} from "@material/web/internal/events/redispatch-event.js";
import '@material/web/switch/switch.js';


export class SidpSwitch extends SidpFormElement {

    static properties = {
        labelBefore: {type: String, attribute: 'label-before'},
        labelAfter: {type: String, attribute: 'label-after'}
    };

    static styles = css`
        :host {
            --md-sys-color-primary-container: var(--sidp-on-primary);

            --md-switch-track-height: var(--sidp-switch-track-height, 32px);
            --md-switch-track-width: var(--sidp-switch-track-width, 52px);
            --md-switch-handle-height: var(--sidp-switch-handle-height, 16px);
            --md-switch-handle-width: var(--sidp-switch-handle-width, 16px);
            --md-switch-selected-handle-height: var(--sidp-switch-selected-handle-height, 24px);
            --md-switch-selected-handle-width: var(--sidp-switch-selected-handle-width, 24px);
        }
        
        :host label {
            display: flex;
            align-items: center;
            gap: 0.5em;
        }
    `;

    constructor() {
        super();
        /**
         * Libellé associé au switch, placé devant.
         * @type {string}
         */
        this.labelBefore = '';
        /**
         * Libellé associé au switch, placé après.
         * @type {string}
         */
        this.labelAfter = '';
        this.showValidity = false;
        this.initialValue = this.initialValue || 'on';
    }

    get selected() {
        return this.wrapped?.selected;
    }

    set selected(selected) {
        if (this.wrapped) {
            this.wrapped.selected = selected;
            this.value = selected ? this.initialValue : null;
        }
    }

    get disabled() {
        return this.wrapped?.disabled;
    }

    set disabled(disabled) {
        if (this.wrapped) {
            this.wrapped.disabled = disabled;
            this.value = disabled ? null : (this.selected ? this.initialValue : null);
        }
    }

    get wrapped() {
        return this.shadowRoot?.querySelector('[data-switch]');
    }

    firstUpdated(changed) {
        super.firstUpdated(changed);
        this.selected = this.hasAttribute('selected');
        this.disabled = this.hasAttribute('disabled');
    }

    render() {
        return html`
            <label>
                ${this.#renderLabelBefore()}
                <md-switch data-switch
                           ?required=${this.required}
                           @change=${this.#handleChange}
                ></md-switch>
                ${this.#renderLabelAfter()}
            </label>
        `;
    }

    reportValidity() {
        return this.wrapped.reportValidity();
    }

    formResetCallback() {
        super.formResetCallback();
        this.selected = this.hasAttribute('selected');
    }

    validate() {
        if (this.wrapped) {
            const valueMissing = this.required && !this.disabled && !this.wrapped.selected;
            return {
                flags: {valueMissing},
                message: valueMissing ? this.wrapped.validationMessage : null,
                anchor: this.wrapped
            };
        }
        return {};
    }

    #renderLabelBefore() {
        if (!this.labelBefore) {
            return nothing;
        }
        return html`${this.labelBefore}`;
    }

    #renderLabelAfter() {
        if (!this.labelAfter) {
            return nothing;
        }
        return html`${this.labelAfter}`;
    }

    #handleChange(e) {
        this.selected = e.target.selected;
        redispatchEvent(this, e);
    }
}

customElements.define('sidp-switch', SidpSwitch);