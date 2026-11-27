import {css, html, LitElement} from 'lit';
import {classMap} from 'lit/directives/class-map.js';
import '../sidp-icon/sidp-icon.js';

export class SidpPanel extends LitElement {
    static properties = {
        opened: {type: Boolean, reflect: true},
        summaryAlwaysVisible: {type: Boolean, attribute: 'summary-always-visible'}
    };

    static styles = css`
        :host {
            font-family: "Roboto", sans-serif;
            display: block;
        }

        .sidp-panel-container {
            display: flex;
            border-radius: 0.5rem;
            border: solid 1px var(--sidp-color-gray-300);
            background: #fff;
            overflow: hidden;
        }

        .sidp-panel-left {
            display: flex;
            align-items: flex-start;
            justify-content: center;
            padding: 0.5rem 0.5rem;
            cursor: pointer;
            user-select: none;
            flex-shrink: 0;
            background-color: rgba(0, 0, 0, 0.02);
            border-right: 1px solid rgba(0, 0, 0, 0.06);
        }

        .sidp-panel-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .sidp-panel-icon {
            transition: transform 200ms ease;
            transform-origin: 50% 40%;
        }

        :host([opened]) .sidp-panel-icon {
            transform: rotate(90deg);
        }

        .sidp-panel-right {
            display: flex;
            flex-direction: column;
            flex: 1;
            min-width: 0;
        }

        .sidp-panel-header {
            padding: 0.5rem 0.75rem;
            cursor: pointer;
            user-select: none;
            overflow: hidden;
            background-color: transparent;
            transition: background-color 150ms ease;
        }

        .sidp-panel-header:hover {
            background-color: rgba(0, 0, 0, 0.03);
        }

        .sidp-panel-summary-wrapper {
            display: flex;
            align-items: center;
            flex: 1;
            min-height: 2.25rem;
            font-weight: 500;
        }

        .sidp-panel-summary {
            flex: 1;
        }

        .sidp-panel-header.animate {
            opacity: 1;
            transform: translateY(0) scale(1);
            max-height: 4rem;
            transition:
                    opacity 250ms ease,
                    transform 250ms ease,
                    max-height 250ms ease;
        }

        :host([opened]) .sidp-panel-header.animate {
            animation: headerFadeOut 280ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        :host:not([opened]) .sidp-panel-header.animate {
            animation: headerFadeIn 280ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .sidp-panel-header.fixed {
            max-height: 4rem;
            opacity: 1;
            transform: none;
            animation: none !important;
        }

        @keyframes headerFadeOut {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
                max-height: 4em;
            }
            90% {
                opacity: 0;
                transform: translateY(-4px) scale(0.98);
                max-height: 0;
            }
            100% {
                opacity: 0;
                transform: translateY(-4px) scale(0.98);
                max-height: 0;
                display: none;
            }
        }

        @keyframes headerFadeIn {
            0% {
                opacity: 0;
                transform: translateY(-4px) scale(0.98);
                max-height: 0;
                display: none;
            }
            10% {
                display: block;
                opacity: 0;
                max-height: 4em;
            }
            100% {
                opacity: 1;
                transform: translateY(0) scale(1);
                max-height: 4em;
            }
        }

        .sidp-panel-body {
            overflow: hidden;
            max-height: 0;
            opacity: 0;
            padding: 0 0.75em;
            transition:
                    max-height 280ms cubic-bezier(0.4, 0, 0.2, 1),
                    opacity 250ms ease,
                    padding-top 250ms ease,
                    padding-bottom 250ms ease,
                    transform 250ms ease;
            transform: translateY(-8px);
        }

        :host([opened]) .sidp-panel-body {
            max-height: 500px;
            opacity: 1;
            padding-top: 0.5rem;
            padding-bottom: 0.75rem;
            transform: translateY(0);
        }

        .sidp-panel-content {
            line-height: 1.5;
        }
    `;

    constructor() {
        super();
        this.opened = false;
        this.summaryAlwaysVisible = false;
    }

    render() {
        const headerClasses = {
            'animate': !this.summaryAlwaysVisible,
            'fixed': this.summaryAlwaysVisible
        };

        return html`
            <div class="sidp-panel-container">
                <div class="sidp-panel-left"
                     @click=${this.toggle}
                     @keydown=${this._onKeydown}>
                    <div class="sidp-panel-toggle">
                        <sidp-icon class="sidp-panel-icon">keyboard_arrow_right</sidp-icon>
                    </div>
                </div>

                <div class="sidp-panel-right">
                    <div class="sidp-panel-header ${classMap(headerClasses)}"
                         @click=${this.toggle}
                         @keydown=${this._onKeydown}>
                        <div class="sidp-panel-summary-wrapper">
                            <div class="sidp-panel-summary">
                                <slot name="summary"></slot>
                            </div>
                        </div>
                    </div>

                    <div class="sidp-panel-body" id="panel-body" role="region">
                        <div class="sidp-panel-content">
                            <slot name="content"></slot>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    toggle() {
        this.opened = !this.opened;
    }
}

customElements.define('sidp-panel', SidpPanel);
