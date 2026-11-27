
import {css, html, LitElement, nothing} from 'lit';
import '@material/web/dialog/dialog.js';
import {redispatchEvent} from '@material/web/internal/events/redispatch-event.js';
import {
    DIALOG_DEFAULT_CLOSE_ANIMATION,
    DIALOG_DEFAULT_OPEN_ANIMATION
} from '@material/web/dialog/internal/animations.js';

export class SidpDialog extends LitElement {

    static properties = {
        /**
         * Si le type est "alert", permet d'indiquer un message important
         * qui nécessite une réponse de l'utilisateur.
         */
        type: {type: String},
        /**
         * Flag permettant de rendre l'élément modal
         */
        modal: {type: Boolean, default: false},
        _open: {type: Boolean, state: true}
    };

    static styles = [
        css`
            :host {
                --md-dialog-container-color: #ffffff;
            }

            md-dialog {
                max-width: var(--sidp-dialog-max-width, 95%);
                max-height: var(--sidp-dialog-max-height, 95%);
            }
        `
    ];

    constructor() {
        super();
        this.type = '';
        this._open = false;
    }

    get open() {
        return this._open;
    }

    firstUpdated() {
        // suppression de l'animation du container grow
        // pour éviter de voir les boutons action apparaître avant la fin de l'animation
        const dialogOpenAnimation = DIALOG_DEFAULT_OPEN_ANIMATION;
        dialogOpenAnimation.container.pop();
        this.dialog.getOpenAnimation = () => dialogOpenAnimation;
        // pour être cohérent avec la suppression du grow à l'ouverture, on supprime le shrink à la fermeture
        const dialogCloseAnimation = DIALOG_DEFAULT_CLOSE_ANIMATION;
        dialogCloseAnimation.container.shift();
        this.dialog.getCloseAnimation = () => dialogCloseAnimation;
        // permet au backdrop de visuellement couvrir toute la page, peu importe où le dialog est placé dans le DOM...
        const backdropStyle = this.dialog.shadowRoot.appendChild(Object.assign(document.createElement('style')));
        backdropStyle.textContent = `
            .scrim {
                background: none !important;
            }
            dialog::backdrop {
                transition: opacity 250ms;
                background-color: rgba(0, 0, 0, 0.4);
            }
            dialog:open::backdrop {
                opacity: 1;
            }
            @starting-style {
                dialog:open::backdrop {
                    opacity: 0;
                }
            }
            dialog.closing::backdrop {
                opacity: 0;
            }
        `;
        const innerDialog = () => this.dialog.shadowRoot.querySelector('dialog');
        this.dialog.addEventListener('close', () => innerDialog().classList.add('closing'));
        this.dialog.addEventListener('closed', () => innerDialog().classList.remove('closing'));
    }

    get dialog() {
        return this.renderRoot.querySelector('[data-dialog]');
    }

    get returnValue() {
        return this.dialog.returnValue;
    }

    render() {
        return html`
            <md-dialog type="${this.type || nothing}"
                       @opened="${this.#handleOpened}"
                       @closed="${this.#handleClosed}"
                       @cancel="${this.#handleCancel}"
                       data-dialog
            >
                <slot name="icon" slot="icon"></slot>
                <slot name="headline" slot="headline"></slot>
                <slot name="content" slot="content"></slot>
                <slot name="actions" slot="actions"></slot>
            </md-dialog>
        `;
    }

    async show() {
        await this.dialog.show();
    }

    async close(returnValue) {
        await this.dialog.close(returnValue);
    }

    /**
     * Redispatch l'évènement "opened" trigger sur le composant encapsulé md-dialog.
     *
     * @param event l'{@link Event} "opened"
     */
    #handleOpened(event) {
        this._open = true;
        redispatchEvent(this, event);
    }

    /**
     * Redispatch l'évènement "closed" trigger sur le composant encapsulé md-dialog.<br>
     * Cela permet de récupérer la valeur "returnValue" à la fermeture du dialog
     * en ajoutant un event listener sur ce dernier.
     *
     * @param event l'{@link Event} "closed"
     */
    #handleClosed(event) {
        this._open = false;
        redispatchEvent(this, event);
    }

    /**
     * Permet de rendre la boite de dialogue modale ou non.
     *
     * @param event l'{@link Event} "cancel"
     */
    #handleCancel(event) {
        if (this.modal) {
            event.preventDefault();
        }
    }
}

customElements.define('sidp-dialog', SidpDialog);