import {css, html, LitElement} from 'lit';

export class SidpCard extends LitElement {

    static styles = css`
        .card {
            background: white;
            margin: 0.5em 0 1em 0;
            border-radius: clamp(1px, 0.2em, 4px);
            box-shadow: 0 2px 1px -1px rgba(0, 0, 0, .2), 
                        0 1px 1px 0 rgba(0, 0, 0, .14), 
                        0 1px 3px 0 rgba(0, 0, 0, .12);
        }
        .card-title {
            font-size: 1.6em;
            padding: clamp(10px, 1em, 50px) clamp(10px, 1em, 50px) 0 clamp(10px, 1em, 50px);
        }
        .card-body {
            padding: clamp(8px, 1em, 40px) clamp(10px, 1em, 50px);
        }
        .card-actions {
            padding: clamp(8px, 1em, 40px) clamp(10px, 1em, 50px);
            border-top: 1px solid rgba(30, 30, 30, 0.1);
        }
    `;

    static properties = {
        _hasTitle: {type: Boolean, state: true},
        _hasActions: {type: Boolean, state: true}
    };

    constructor() {
        super();
        this._hasTitle = false;
        this._hasActions = false;
    }

    firstUpdated() {
        const actionsSlot = this.shadowRoot.querySelector('slot[name=actions]');
        this._hasActions = actionsSlot.assignedNodes({flatten: true}).length > 0;
        const titleSlot = this.shadowRoot.querySelector('slot[name=title]');
        this._hasTitle = titleSlot.assignedNodes({flatten: true}).length > 0;
    }

    render() {
        return html`
            <div class="card" part="base">
                ${this.#renderTitle()}
                <div class="card-body" part="body">
                    <slot></slot>
                </div>
                ${this.#renderActions()}
            </div>
        `;
    }

    #renderTitle() {
        const slot = html`<slot name="title"></slot>`;
        return this._hasTitle ? html`<div class="card-title" part="title">${slot}</div>` : slot;
    }

    #renderActions() {
        const slot = html`<slot name="actions"></slot>`;
        return this._hasActions ? html`<div class="card-actions" part="actions">${slot}</div>` : slot;
    }
}

customElements.define('sidp-card', SidpCard);