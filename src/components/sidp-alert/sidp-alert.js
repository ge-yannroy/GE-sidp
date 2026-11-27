import {css, html, LitElement} from 'lit';
import '@shoelace-style/shoelace/dist/components/alert/alert.js';
import '../sidp-icon/sidp-icon.js';

export class SidpAlert extends LitElement {

    static properties = {
        type: {type: String},
        hidden: {type: Boolean},
        duration: {type: Number},
        closable: {type: Boolean}
    };

    static styles = css`
        :host {
            font-family: "Roboto", sans-serif;
            display: block;
            margin-bottom: 0.5em;
        }
    `;

    constructor() {
        super();
        this.type = 'error';
        this.hidden = false;
        this.duration = Infinity;
        this.closable = false;
    }

    get alert() {
        return this.shadowRoot.querySelector('[data-alert]');
    }

    render() {
        return html`
            <sl-alert variant="${this.#determineVariant()}"
                      ?open="${!this.hidden}"
                      ?closable="${this.closable}"
                      duration="${this.duration}"
                      data-alert>
                <sidp-icon style="height: 24px;" slot="icon">${this.#determineIcon()}</sidp-icon>
                <slot></slot>
            </sl-alert>
        `;
    }

    async toast() {
        this.#setAlertMessage();
        await this.alert.toast();
        this.remove();
    }

    show() {
        return this.alert.show();
    }

    hide() {
        return this.alert.hide();
    }

    #determineVariant() {
        switch (this.type) {
            case "info":
                return "primary";
            case "success":
                return "success";
            case "warning":
                return "warning";
            default: // "error" est le type par défaut
                return "danger";
        }
    }

    #determineIcon() {
        switch (this.type) {
            case "info":
                return "info";
            case "success":
                return "check_circle";
            case "warning":
                return "warning";
            default: // "error" est le type par défaut
                return "report";
        }
    }

    /**
     * Construit le message de l'alerte en concaténant les nodes contenus dans le slot par défaut du composant
     * pour l'ajouter dans le composant encapsulé.
     *
     * L'appel à toast() sur le composant encapsulé copie ce dernier dans un autre endroit du DOM.
     * Comme le message est contenu dans un slot par défaut (sans nom) et que sidp-alert
     * fait de même, on dirait que le composant encapsulé perd la référence aux nœuds slotted
     * avec la copie et n'affiche donc pas le message.
     * Pour palier à ce problème, on copie manuellement dans le div du composant encapsulé le message de sidp-alert
     */
    #setAlertMessage() {
        const slot = this.renderRoot.querySelector('slot');
        const childNodes = slot.assignedNodes({flatten: true});
        let message = '';
        childNodes.forEach(node => {
            if (node.outerHTML) {
                message += node.outerHTML;
            } else { // s'il y a juste un message sans balise
                message += node.textContent;
            }
        });
        this.alert.shadowRoot.querySelector('div[part="message"]').innerHTML = message;
    }
}

customElements.define('sidp-alert', SidpAlert);