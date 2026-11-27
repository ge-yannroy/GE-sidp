import {css, html, LitElement} from 'lit';
import '@material/mwc-top-app-bar-fixed/mwc-top-app-bar-fixed.js';

export class SidpTopAppBar extends LitElement {

    static styles = css`
        :host {
            box-shadow: 0 2px 4px -1px rgba(0, 0, 0, .2),
                        0 4px 5px 0 rgba(0, 0, 0, .14),
                        0 1px 10px 0 rgba(0, 0, 0, .12);
            display: block;
            position: sticky;
            z-index: 1;
        }
    `;

    render() {
        return html`
            <mwc-top-app-bar-fixed data-top-app-bar>
                <slot name="navigationIcon" slot="navigationIcon"></slot>
                <slot name="title" slot="title"></slot>
                <slot name="actionItems" slot="actionItems"></slot>
                <slot></slot>
            </mwc-top-app-bar-fixed>
        `;
    }

    firstUpdated(changed) {
        super.firstUpdated(changed);
        if (this.renderRoot) {
            setTimeout(() => {
                this.renderRoot.querySelector('mwc-top-app-bar-fixed')
                    .renderRoot.querySelector('.mdc-top-app-bar__title')
                    .style = 'position: relative; top: -0.05em; padding-left: 1em;';
            });
        }
    }

    /**
     * Exécute le {@linkcode callback} spécifié quand un click est effectué sur l'icône de navigation.
     *
     * @param callback le callback à exécuter quand l'évènement est déclenché
     */
    onNavigationIconClick(callback) {
        this.renderRoot.querySelector('[data-top-app-bar]').addEventListener('MDCTopAppBar:nav', callback);
    }
}

customElements.define('sidp-top-app-bar', SidpTopAppBar);