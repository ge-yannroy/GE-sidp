import {css, html, LitElement} from 'lit';
import '@material/web/tabs/tabs.js';
import {redispatchEvent} from "@material/web/internal/events/redispatch-event.js";

export class SidpTabs extends LitElement {

    static properties = {
        /** Le panneau actuellement affiché */
        _displayedPanel: {type: HTMLElement, state: true}
    };

    static styles = css`
        :host {
            --md-primary-tab-container-color: var(--sidp-background);
            --md-primary-tab-active-indicator-color: var(--sidp-primary);
            --md-primary-tab-icon-color: rgba(0, 0, 0, .54);
            --md-secondary-tab-container-color: var(--sidp-background);
            --md-secondary-tab-active-indicator-color: var(--sidp-primary);
            --md-secondary-tab-icon-color: rgba(0, 0, 0, .54);
        }
    `;

    constructor() {
        super();
        this._displayedPanel = undefined;
    }

    render() {
        return html`
            <md-tabs @change="${this.#handleTabSelected}">
                <slot></slot>
            </md-tabs>
        `;
    }

    get activeTab() {
        const root = this.getRootNode().getElementById(this.id);
        return root.querySelector('[active]') || root.firstElementChild;
    }

    get activePanel() {
        const activePanelId = this.activeTab.getAttribute('aria-controls');
        return this.getRootNode().getElementById(activePanelId);
    }

    firstUpdated() {
        this._displayedPanel = this.activePanel;
        const panels = this.getRootNode().getElementById(`${this.id}-panels`);
        panels.querySelectorAll('[role="tabpanel"]').forEach(panel => panel.hidden = panel !== this._displayedPanel);
    }

    #handleTabSelected(event) {
        this.shadowRoot.querySelector('md-tabs').getUpdateComplete().then(() => {
            this._displayedPanel.hidden = true;
            this._displayedPanel = this.activePanel;
            this._displayedPanel.hidden = false;
            redispatchEvent(this, event);
        });
    }
}

customElements.define('sidp-tabs', SidpTabs);