import {css, html, LitElement} from 'lit';
import '@material/web/progress/circular-progress.js';

export class SidpCircularProgress extends LitElement {

    static styles = css`
        md-circular-progress {
            --md-circular-progress-size: var(--sidp-circular-progress-size, 3em);
            --md-sys-color-primary: var(--sidp-circular-progress-color, var(--sidp-primary));
        }
    `;

    static properties = {
        /**
         * Indique que la progression est indéterminée.
         */
        indeterminate: {type: Boolean},
        /**
         * La valeur de progression, entre 0 et 1.
         */
        value: {type: Number},
        /**
         * Ajoute un aria-label au composant.
         */
        ariaLabel: {type: String}
    };

    constructor() {
        super();
        this.indeterminate = false;
        this.value = 0;
        this.ariaLabel = 'Circular progress';
    }

    render() {
        return html`
            <md-circular-progress value=${this.value}
                                  ?indeterminate=${this.indeterminate}
                                  aria-label=${this.ariaLabel}>
            </md-circular-progress>
        `;
    }
}

customElements.define('sidp-circular-progress', SidpCircularProgress);
