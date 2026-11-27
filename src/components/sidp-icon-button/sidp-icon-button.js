import {css, LitElement} from 'lit';
import {html as staticHtml, literal} from 'lit/static-html.js';
import '@material/web/iconbutton/filled-icon-button.js';
import '@material/web/iconbutton/outlined-icon-button.js';
import '@material/web/iconbutton/icon-button.js';
import {internals} from '@material/web/labs/behaviors/element-internals.js';
import {setupFormSubmitter} from '@material/web/internal/controller/form-submitter.js';

export class SidpIconButton extends LitElement {

    static formAssociated = true;

    static properties = {
        type: {type: String},
        standard: {type: Boolean}, // pour afficher un icon-button standard
        filled: {type: Boolean}, // pour afficher un icon-button rempli
        outlined: {type: Boolean}, // pour afficher un icon-button "contour"
        disabled: {type: Boolean} // pour désactiver le bouton
    };

    static styles = css`
        :host {
            --md-icon-button-icon-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-icon-button-outline-color: var(--sidp-button-color, var(--sidp-primary));
            --md-sys-color-primary: var(--sidp-button-color, var(--sidp-primary));
            --md-icon-button-hover-state-layer-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-icon-button-hover-state-layer-color: var(--sidp-button-color, var(--sidp-primary));
            --size: var(--sidp-icon-button-size, 40px);

            display: inline-flex;
            width: var(--size);
            height: var(--size);
        }

        md-icon-button, md-filled-icon-button, md-outlined-icon-button {
            width: var(--size);
            height: var(--size);
        }
    `;

    constructor() {
        super();
        this.type = 'submit';
        this.standard = false;
        this.filled = false;
        this.outlined = false;
        this.disabled = false;
        // on applique cette méthode d'affectation pour attachInternal()
        // afin que ce composant fonctionne avec @material/web/internal/controller/form-submitter.js
        this[internals] = this.attachInternals();
    }

    render() {
        if (this.standard === false && this.filled === false && this.outlined === false) {
            this.standard = true; // on veut le bouton standard par défaut
        }
        let iconButton = '';
        if (this.standard) {
            iconButton = literal`md-icon-button`;
        } else if (this.filled) {
            iconButton = literal`md-filled-icon-button`;
        } else if (this.outlined) {
            iconButton = literal`md-outlined-icon-button`;
        }
        return staticHtml`
            <${iconButton} type="${this.type}" ?disabled="${this.disabled}">
                <slot></slot>
            </${iconButton}>
        `;
    }
}

// permet à ce composant de soumettre les formulaires
setupFormSubmitter(SidpIconButton);

customElements.define('sidp-icon-button', SidpIconButton);