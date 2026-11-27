import {css, LitElement} from 'lit';
import {html as staticHtml, literal} from 'lit/static-html.js';
import '@material/web/chips/assist-chip.js';
import '@material/web/chips/input-chip.js';
import '@material/web/chips/filter-chip.js';
import '@material/web/chips/suggestion-chip.js';
import {redispatchEvent} from '@material/web/internal/events/redispatch-event.js';

export class SidpChip extends LitElement {

    static properties = {
        assist: {type: Boolean},
        input: {type: Boolean},
        filter: {type: Boolean},
        suggestion: {type: Boolean},
        label: {type: String},
        removeOnly: {type: Boolean},
        selected: {type: Boolean}
    };

    static styles = css`
        :host {
            --md-assist-chip-outline-color: var(--sidp-primary, var(--md-sys-color-outline, #333333));
            --md-assist-chip-label-text-color: var(--sidp-primary, var(--md-sys-color-on-surface), #333333);
            --md-input-chip-outline-color: var(--sidp-primary, var(--md-sys-color-outline, #333333));
            --md-input-chip-label-text-color: var(--sidp-primary, var(--md-sys-color-on-surface), #333333);
            --md-filter-chip-outline-color: var(--sidp-primary, var(--md-sys-color-outline, #333333));
            --md-filter-chip-label-text-color: var(--sidp-primary, var(--md-sys-color-on-surface), #333333);
            --md-suggestion-chip-outline-color: var(--sidp-primary, var(--md-sys-color-outline, #333333));
            --md-suggestion-chip-label-text-color: var(--sidp-primary, var(--md-sys-color-on-surface), #333333);
        }
    `;

    constructor() {
        super();
        this.assist = false;
        this.input = false;
        this.filter = false;
        this.suggestion = true;
        this.label = '';
        this.removeOnly = false;
        this.selected = false;
    }

    render() {
        let variant;
        if (this.assist) {
            variant = literal`md-assist-chip`;
        } else if (this.input) {
            variant = literal`md-input-chip`;
        } else if (this.filter) {
            variant = literal`md-filter-chip`;
        } else {
            variant = literal`md-suggestion-chip`;
        }
        return staticHtml`
            <${variant} label=${this.label}
                        ?remove-only="${this.removeOnly}"
                        ?selected="${this.selected}"
                        @remove="${this.handleRemove}">
            </${variant}>
        `;
    }

    /**
     * Redispatch l'évènement "remove" trigger sur le composant encapsulé md-chip.
     *
     * @param event l'{@link Event} "remove"
     */
    handleRemove(event) {
        redispatchEvent(this, event);
    }
}

customElements.define('sidp-chip', SidpChip);