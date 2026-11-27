import {css, html, LitElement, nothing} from 'lit';
import {html as staticHtml, literal} from 'lit/static-html.js';
import '@material/web/button/text-button.js';
import '@material/web/button/filled-button.js';
import '@material/web/button/outlined-button.js';
import {setupFormSubmitter} from '@material/web/internal/controller/form-submitter.js';
import {internals} from '@material/web/labs/behaviors/element-internals.js';

export class SidpButton extends LitElement {
    static formAssociated = true;

    static properties = {
        /**
         * Bouton avec juste le texte (défaut).
         */
        text: {type: Boolean},
        /**
         * Bouton rempli.
         */
        filled: {type: Boolean},
        /**
         * Bouton avec bordure.
         */
        outlined: {type: Boolean},
        /**
         * Permet de désactiver le bouton.
         */
        disabled: {type: Boolean, reflect: true},
        /**
         * Le type du bouton : submit (défaut), button ou reset
         */
        type: {type: String},
        /**
         * Permet d'ajouter une icône au bouton.
         */
        icon: {type: String},
        /**
         * Permet de placer l'icône après le texte du bouton.
         */
        trailingIcon: {type: Boolean, attribute: 'trailing-icon'},
        /**
         * Lien HTML vers lequel le bouton redirigera.
         */
        href: {type: String},
        /**
         * Target pour indiquer où sera ouvert le lien.
         */
        target: {type: String}
    };

    static styles = css`
        :host {
            --md-filled-button-container-height: var(--sidp-button-height, 40px);
            --md-outlined-button-container-height: var(--sidp-button-height, 40px);
            --md-text-button-container-height: var(--sidp-button-height, 40px);
            --md-filled-button-container-color: var(--sidp-button-color, var(--sidp-primary));
            --md-filled-button-label-text-color: var(--sidp-filled-button-label-color, var(--sidp-on-primary));
            --md-outlined-button-outline-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-button-label-text-color: var(--sidp-button-color, var(--sidp-primary));
            --md-text-button-label-text-color: var(--sidp-button-color, var(--sidp-primary));
            --md-filled-button-focus-label-text-color: var(--sidp-filled-button-label-color, var(--sidp-on-primary));
            --md-filled-button-hover-label-text-color: var(--sidp-filled-button-label-color, var(--sidp-on-primary));
            --md-filled-button-pressed-label-text-color: var(--sidp-filled-button-label-color, var(--sidp-on-primary));
            --md-outlined-button-focus-icon-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-button-focus-label-text-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-button-hover-icon-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-button-hover-label-text-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-button-hover-state-layer-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-button-pressed-icon-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-button-pressed-label-text-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-button-pressed-state-layer-color: var(--sidp-button-color, var(--sidp-primary));
            --md-outlined-button-pressed-outline-color: var(--sidp-button-color, var(--sidp-primary));
            --md-text-button-focus-icon-color: var(--sidp-button-color, var(--sidp-primary));
            --md-text-button-focus-label-text-color: var(--sidp-button-color, var(--sidp-primary));
            --md-text-button-hover-icon-color: var(--sidp-button-color, var(--sidp-primary));
            --md-text-button-hover-label-text-color: var(--sidp-button-color, var(--sidp-primary));
            --md-text-button-hover-state-layer-color: var(--sidp-button-color, var(--sidp-primary));
            --md-text-button-pressed-icon-color: var(--sidp-button-color, var(--sidp-primary));
            --md-text-button-pressed-label-text-color: var(--sidp-button-color, var(--sidp-primary));
            --md-text-button-pressed-state-layer-color: var(--sidp-button-color, var(--sidp-primary));
            --md-focus-ring-color: var(--sidp-button-color, var(--sidp-primary));
        }
        md-icon {
            color: var(--sidp-button-color, var(--sidp-primary));
        }
        md-filled-button > md-icon {
            color: var(--sidp-filled-button-label-color, var(--sidp-on-primary));
        }
    `;

    constructor() {
        super();
        this.text = false;
        this.filled = false;
        this.outlined = false;
        this.disabled = false;
        this.type = 'submit';
        this.icon = '';
        this.trailingIcon = false;
        this.href = '';
        this.target = '';
        // on applique cette méthode d'affectation pour attachInternal()
        // afin que ce composant fonctionne avec @material/web/internal/controller/form-submitter.js
        this[internals] = this.attachInternals();
    }

    get form() {
        return this[internals].form;
    }

    render() {
        if (!this.filled && !this.outlined && !this.text) {
            this.text = true; // bouton texte par défaut
        }
        let button = '';
        if (this.text) {
            button = literal`md-text-button`;
        } else if (this.filled) {
            button = literal`md-filled-button`;
        } else if (this.outlined) {
            button = literal`md-outlined-button`;
        }
        return staticHtml`
            <${button} type="${this.type}"
                       ?trailing-icon="${this.trailingIcon}"
                       ?disabled="${this.disabled}"
                       href="${this.href}"
                       target="${this.target}">
                <slot></slot>
                ${this.renderIcon()}
            </${button}>
        `;
    }

    renderIcon() {
        if (!this.icon) {
            return nothing;
        }
        // des styles sont appliqués au slot "icon" par le bouton Material
        // ce qui affiche mal l'icône si ce n'est pas directement le md-icon qui reçoit ces styles
        // donc on se sert directement de md-icon au lieu de sidp-icon...
        return html`<md-icon slot="icon">${this.icon}</md-icon>`;
    }
}

// permet à ce composant de soumettre les formulaires
setupFormSubmitter(SidpButton);

customElements.define('sidp-button', SidpButton);