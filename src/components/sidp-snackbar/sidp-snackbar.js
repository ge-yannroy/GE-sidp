import {html, LitElement, nothing} from 'lit';
import '@material/mwc-snackbar/mwc-snackbar.js';

export class SidpSnackbar extends LitElement {

    static properties = {
        /** Le texte à afficher dans la snackbar. */
        text: {type: String},
        /** Le timeout d'affichage de la snackbar, en millisecondes (5000 par défaut, -1 pour désactiver le timeout). */
        timeout: {type: Number},
        /** Contrôle l'ouverture et la fermeture de la snackbar. */
        open: {type: Boolean}
    };

    constructor() {
        super();
        this.text = '';
        this.open = false;
        this.timeout = null; // init à null pour ne pas l'ajouter dans le composant encapsulé s'il n'est pas utilisé
    }

    render() {
        return html`
            <mwc-snackbar labelText="${this.text}" ?open="${this.open}" timeoutMs="${this.timeout || nothing}">
                <slot name="action" slot="action"></slot>
                <slot name="dismiss" slot="dismiss"></slot>
            </mwc-snackbar>
        `;
    }
}

customElements.define('sidp-snackbar', SidpSnackbar);