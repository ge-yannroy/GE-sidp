import {css, html} from 'lit';
import '@material/web/radio/radio.js';
import {redispatchEvent} from '@material/web/internal/events/redispatch-event.js';
import {SingleSelectionController} from '@material/web/radio/internal/single-selection-controller.js';
import {SidpFormElement} from "../SidpFormElement.js";

export class SidpRadio extends SidpFormElement {

    static properties = {
        label: {type: String}, // Libellé associé au radio bouton
    };

    static styles = css`
        md-radio {
            vertical-align: text-bottom;
        }
    `;

    constructor() {
        super();
        this.label = '';
        this.initialValue = this.initialValue || 'on';
        this.selectionController = new SingleSelectionController(this);
        this.addController(this.selectionController);
    }

    get wrapped() {
        return this.renderRoot?.querySelector('md-radio');
    }

    get type() {
        return "radio";
    }

    get checked() {
        return this.wrapped?.checked;
    }

    set checked(checked) {
        if (this.wrapped) {
            this.wrapped.checked = checked;
            this.value = checked ? this.initialValue : null;
            this.selectionController.handleCheckedChange();
        }
    }

    render() {
        return html`
            <label>
                <md-radio name=${this.name}
                          value=${this.value}
                          ?disabled=${this.disabled}
                          ?required=${this.required}
                          @change=${this.#handleChange}
                ></md-radio>
                ${this.label}
            </label>
        `;
    }

    firstUpdated(changed) {
        super.firstUpdated(changed);
        this.checked = this.hasAttribute('checked');
        this.disabled = this.hasAttribute('disabled');
        this.value = this.checked ? this.initialValue : null;
    }

    click() {
        this.wrapped?.click();
    }

    formResetCallback() {
        super.formResetCallback();
        this.checked = this.hasAttribute('checked');
    }

    reportValidity() {
        return this.wrapped?.reportValidity();
    }

    setCustomValidity(errorMessage) {
        // on surcharge la méthode pour aller le setCustomValidity() sur le composant wrappé
        super.setCustomValidity(errorMessage);
        this.wrapped?.setCustomValidity(errorMessage);
    }

    validate() {
        if (this.wrapped) {
            let required = false;
            let checked = false;
            this.selectionController.controls.forEach(radio => {
                if (radio.checked) {
                    checked = true;
                }
                if (radio.required) {
                    required = true;
                }
            });
            const valueMissing = required && !checked;
            return {
                flags: {valueMissing},
                message: valueMissing ? 'Veuillez sélectionner une de ces options.' : null,
                anchor: this.wrapped
            };
        }
        return {};
    }

    /**
     * Gère le changement sur le radio et redispatch l'évènement change.
     *
     * @param event l'évènement déclenché
     *
     * @see @material/web/radio/radio.js#handleChange
     */
    #handleChange(event) {
        if (this.disabled) {
            return;
        }
        this.checked = event.target.checked;
        redispatchEvent(this, event);
    }
}

customElements.define('sidp-radio', SidpRadio);