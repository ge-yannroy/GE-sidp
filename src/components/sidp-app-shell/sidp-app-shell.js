import {css, html, LitElement} from 'lit';

export class SidpAppShell extends LitElement {

    static styles = css`
        :host {
            --sidp-drawer-height: calc(100% - 64px); /* 64px correspond à la hauteur de la top-bar */
        }
        sidp-top-app-bar sidp-icon {
            color: var(--sidp-on-primary);
        }
        h1 {
            font-size: 1.25em;
            font-weight: normal;
            margin-bottom: 0.6em;
        }
        @media (max-width: 599px) {
            :host {
                --sidp-drawer-height: calc(100% - 56px); /* 56px correspond à la hauteur de la top-bar */
            }
        }
    `;

    static properties = {
        appTitle: {type: String, attribute: 'app-title'},
        _hasTitleSlot: {type: Boolean, state: true},
        closeDrawer : {type: Boolean, attribute: 'close-drawer'}
    };

    constructor() {
        super();
        this.appTitle = '';
        this._hasTitleSlot = false;
        this.closeDrawer = false;
    }

    render() {
        return html`
            <sidp-top-app-bar data-app-bar>
                <sidp-icon-button slot="navigationIcon">
                    <sidp-icon filled>menu</sidp-icon>
                </sidp-icon-button>
                ${this.#renderTitle()}
                <slot name="app-bar-actions" slot="actionItems"></slot>
            </sidp-top-app-bar>
            <sidp-drawer data-nav-drawer ?open=${!this.closeDrawer} type="dismissible">
                <slot name="app-nav-drawer"></slot>
                <slot slot="appContent"></slot>
            </sidp-drawer>
        `;
    }

    #renderTitle() {
        const slot = html`<slot name="app-title" slot="title"></slot>`;
        return this._hasTitleSlot ? slot : html`${slot}<h1 slot="title">${this.appTitle}</h1>`;
    }

    firstUpdated() {
        const titleSlot = this.shadowRoot.querySelector('slot[name=app-title]');
        this._hasTitleSlot = titleSlot.assignedNodes({flatten: true}).length > 0;
        const drawer = this.shadowRoot.querySelector('[data-nav-drawer]');
        const mediaQuery = window.matchMedia('(min-width: 1024px)');
        const updateNav = () => {
            drawer.open = mediaQuery.matches && !this.closeDrawer;
            drawer.type = mediaQuery.matches ? 'dismissible' : 'modal';
        }
        mediaQuery.addEventListener('change', updateNav);
        updateNav();
        const nav = this.shadowRoot.querySelector('slot[name=app-nav-drawer]');
        nav.onclick = () => drawer.open = drawer.type !== 'modal';
        const bar = this.shadowRoot.querySelector('[data-app-bar]');
        bar.getUpdateComplete().then(() => bar.onNavigationIconClick(() => drawer.toggle()));
    }
}

customElements.define('sidp-app-shell', SidpAppShell);