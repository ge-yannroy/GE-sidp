import {css, html, LitElement} from 'lit';
import {internals} from '@material/web/labs/behaviors/element-internals.js';

export class SidpButtonGroup extends LitElement {
    static styles = css`
        div {
            display: flex;
            flex-wrap: nowrap;
            white-space: nowrap;
            gap: 1px;
        }
    `;

    constructor() {
        super();
        // on applique cette méthode d'affectation pour attachInternal()
        // afin que ce composant fonctionne avec @material/web/internal/controller/form-submitter.js
        this[internals] = this.attachInternals();
    }

    get form() {
        return this[internals].form;
    }

    firstUpdated() {
        const borderRadiusRoundedOnLeft = "25px 0 0 25px";
        const borderRadiusRoundedOnRight = "0 25px 25px 0";
        const borderRadiusSquared = "0";
        let sidpElements = this.children;

        // temporisation pour que le composant md ait le temps de s'initialiser
        setTimeout(function () {

            for (let positionElement = 0; positionElement < sidpElements.length; positionElement++) {
                const sidpElement = sidpElements[positionElement];
                let mdElement = sidpElement.shadowRoot.firstElementChild;

                // ajuste padding si icône seule
                if (sidpElement.textContent.trim().length === 0
                        && ['MD-TEXT-BUTTON', 'MD-FILLED-BUTTON', 'MD-OUTLINED-BUTTON'].includes(mdElement.tagName)) {
                    mdElement.style.paddingLeft = '6px';
                    mdElement.style.paddingRight = 0;
                }

                // arrondit les éléments md en fonction de leur position
                let borderRadius = (positionElement === 0) ?
                        borderRadiusRoundedOnLeft :
                        (positionElement === sidpElements.length - 1) ?
                                borderRadiusRoundedOnRight :
                                borderRadiusSquared;
                mdElement.style.borderRadius = borderRadius;
                if (mdElement.tagName === 'MD-OUTLINED-BUTTON') {
                    mdElement.shadowRoot.querySelector("div.outline").style.borderRadius = borderRadius;
                }
            }
        }, 10);
    }

    render() {
        return html`
            <div>
                <slot></slot>
            </div>
        `;
    }

}

customElements.define('sidp-button-group', SidpButtonGroup);