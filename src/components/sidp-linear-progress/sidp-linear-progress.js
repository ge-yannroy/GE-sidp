import {html, LitElement} from 'lit';
import '@material/web/progress/linear-progress.js';

export class SidpLinearProgress extends LitElement {

    static properties = {
        /**
         * Indique que la progression est indéterminée.
         */
        indeterminate: {type: Boolean},
        /**
         * Ajoute un aria-label au composant.
         */
        ariaLabel: {type: String, attribute: 'aria-label'},
        /**
         * La valeur de progression, entre 0 et 1.
         */
        value: {type: Number}
    };

    constructor() {
        super();
        this.ariaLabel = '';
        this.indeterminate = false;
        this.value = 0;
    }

    render() {
        return html`
            <md-linear-progress value=${this.value}
                                aria-label=${this.ariaLabel}
                                ?indeterminate=${this.indeterminate}
            >
            </md-linear-progress>
        `;
    }
}

customElements.define('sidp-linear-progress', SidpLinearProgress);