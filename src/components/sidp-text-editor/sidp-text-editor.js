import {css, html, nothing} from 'lit';
import {SidpFormElement} from '../SidpFormElement.js';
import {marked} from 'marked';
import {redispatchEvent} from "@material/web/internal/events/redispatch-event.js";
import {classMap} from "lit/directives/class-map.js";

const BOLD_MARKER = "**";
const ITALIC_MARKER = "*";
const SUPERSCRIPT_MARKER = "^";
const SUBSCRIPT_MARKER = "~";

// Ajout à la librairie marked.js les markdown customs : superscript (^) et subscript (~)
const superscriptExtension = {
    name: 'superscript',
    level: 'inline',

    start(src) {
        return src.indexOf(SUPERSCRIPT_MARKER);
    },

    tokenizer(src) {
        const match = /^\^([^^\n]+)\^/.exec(src);
        if (!match) {
            return false;
        }

        return {
            type: 'superscript',
            raw: match[0],
            text: match[1]
        };
    },

    renderer(token) {
        return `<sup>${token.text}</sup>`;
    }
};

const subscriptExtension = {
    name: 'subscript',
    level: 'inline',

    start(src) {
        return src.indexOf(SUBSCRIPT_MARKER);
    },

    tokenizer(src) {
        const match = /^~([^~\n]+)~/.exec(src);
        if (!match) {
            return false;
        }

        return {
            type: 'subscript',
            raw: match[0],
            text: match[1]
        };
    },

    renderer(token) {
        return `<sub>${token.text}</sub>`;
    }
};

marked.use({
    extensions: [
        superscriptExtension,
        subscriptExtension
    ]
});

export class SidpTextEditor extends SidpFormElement {

    static properties = {
        /**
         * Le type de champ texte. Ne supporte que text (défaut) et textarea.
         */
        type: {type: String},
        /**
         * Le libellé du champ texte.
         */
        label: {type: String},
        /**
         * Le placeholder du champ texte.
         */
        placeholder: {type: String},
        /**
         * Le nombre de lignes du textarea (1 par défaut).
         */
        rows: {type: Number},
        /**
         * Le nombre maximum de caractères saisissables.
         */
        maxLength: {type: Number},
        /**
         * Pour rentre le champ read-only.
         */
        readonly: {type: Boolean}
    };

    static styles = [
        css`
            :host {
                --sidp-icon-button-size: 28px;

                container: sidp-text-editor / inline-size;
                display: inline-flex;
                flex-direction: column;
            }

            .buttons {
                display: flex;
                gap: 1rem;
                margin-bottom: 0.25rem;
                justify-content: end;
            }
            
            .editor-wrapper {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
            }

            .preview {
                padding: 1.075em 0.925em;
                box-sizing: border-box;
                font-family: inherit;
                border: 1px solid #CAC4D0;
                border-radius: 4px;
                background-color: #fafafa;
                color: #727274;

                &:empty::after {
                    content: 'Aperçu du texte...';
                }

                p {
                    margin: 0;
                    padding: 0;
                }
            }
            
            .counter-spacer {
                margin-bottom: 20px;
            }
            
            @container sidp-text-editor (width > 700px) {
                .buttons {
                    width: 50%;
                }
                
                .editor-wrapper {
                    flex-direction: row;

                    & > * {
                        width: 50%;
                    }
                }
            }
        `
    ];

    constructor() {
        super();
        this.type = 'text';
        this.label = '';
        this.placeholder = '';
        this.rows = 1;
        this.maxLength = null;
        this.readonly = false;
    }

    get textField() {
        return this.renderRoot?.querySelector('[data-text-field]');
    }

    get preview() {
        return this.renderRoot?.querySelector('[data-preview]');
    }

    firstUpdated(changedProperties) {
        super.firstUpdated(changedProperties);
        setTimeout(() => {
            this.value = this.#sanitize(this.value);
            this.#updatePreview();
        });
    }

    render() {
        const type = this.type !== 'text' && this.type !== 'textarea' ? 'text' : this.type;
        // on veut ajouter un margin au div preview quand on a un maxLength pour éviter
        // que la preview ne soit plus haute que le champ de saisi quand il a le compteur de caractères saisis
        const classes = {
            'counter-spacer': this.maxLength !== null,
        };
        return html`
            <div data-buttons class="buttons" part="buttons">
                <sidp-icon-button @click="${this.#handleClickBold}">
                    <sidp-icon>format_bold</sidp-icon>
                </sidp-icon-button>
                <sidp-icon-button @click="${this.#handleClickItalic}">
                    <sidp-icon>format_italic</sidp-icon>
                </sidp-icon-button>
                <sidp-icon-button @click="${this.#handleClickSuperscript}">
                    <sidp-icon>superscript</sidp-icon>
                </sidp-icon-button>
                <sidp-icon-button @click="${this.#handleClickSubscript}">
                    <sidp-icon>subscript</sidp-icon>
                </sidp-icon-button>
            </div>
            <div class="editor-wrapper">
                <md-outlined-text-field data-text-field
                                        autocomplete="off"
                                        type="${type}"
                                        label="${this.label}"
                                        placeholder="${this.placeholder}"
                                        ?required=${this.required}
                                        ?disabled=${this.disabled}
                                        ?readonly=${this.readonly}
                                        rows="${this.rows}"
                                        maxLength=${this.maxLength || nothing}
                                        .value=${this.value}
                                        @input="${this.#handleInput}"
                ></md-outlined-text-field>
                <div data-preview class="preview ${classMap(classes)}" part="preview"></div>
            </div>
        `;
    }

    formResetCallback() {
        if (!this.textField) {
            this.#logErrorOnTextField();
            return;
        }
        this.textField.reset();
        this.textField.value = this.initialValue;
        super.formResetCallback();
        this.#updatePreview();
    }

    reportValidity() {
        return this.textField?.reportValidity();
    }

    setCustomValidity(errorMessage) {
        super.setCustomValidity(errorMessage);
        this.textField?.setCustomValidity(errorMessage);
    }

    validate() {
        if (this.renderRoot && this.textField) {
            return {
                flags: this.textField.validity,
                message: this.textField.validationMessage,
                anchor: this.textField
            };
        }
        return {};
    }

    #updatePreview() {
        const previewHtml = marked.parse(this.value, {
            breaks: true, // autorise les sauts de lignes
            gfm: true // GitHub Flavored Markdown, nécessaire pour `breaks: true`
        });
        if (this.preview['setHTML']) {
            // voir https://hacks.mozilla.org/2026/02/goodbye-innerhtml-hello-sethtml-stronger-xss-protection-in-firefox-148/
            this.preview.setHTML(previewHtml);
        } else {
            this.preview.innerHTML = previewHtml;
        }
    }

    #handleInput(e) {
        if (!this.textField) {
            this.#logErrorOnTextField();
            return;
        }
        const cursorStart = this.textField.selectionStart;
        const cursorEnd = this.textField.selectionEnd;
        let value = e.target.value;
        const sanitized = this.#sanitize(e.target.value);
        if (value !== sanitized) {
            value = sanitized;
            this.textField.value = value;
            // on replace le cursor là où il était avant sanitization
            this.textField.selectionStart = Math.min(cursorStart, value.length);
            this.textField.selectionEnd = Math.min(cursorEnd, value.length);
        }
        this.value = value;
        this.#updatePreview();
        redispatchEvent(this, e);
    }

    #sanitize(value) {
        // supprime le Markdown autre que ** et * + supprime les tags HTML
        return value
                // titres
                .replaceAll(/^#{1,6}\s+/gm, '')
                // souligné
                .replaceAll(/(_+)([^_\n]+)\1/g, '$2')
                // listes
                .replaceAll(/^\s*[-*+]\s+/gm, '')
                // listes numérotées
                .replaceAll(/^\s*\d+\.\s+/gm, '')
                // liens
                .replaceAll(/\[(.*?)\]\([^)]*\)/g, '$1')
                // images
                .replaceAll(/!\[(.*?)\]\([^)]*\)/g, '$1')
                // citations
                .replaceAll(/^>\s*/gm, '')
                // code
                .replaceAll(/`(.*?)`/g, '$1')
                // règles horizontales
                .replaceAll(/^[-*_]{3,}\s*$/gm, '')
                // balises HTML
                .replaceAll(/<[^>]+>/g, '');
    }

    #handleClickBold() {
        this.#toggleWrap(BOLD_MARKER);
    }

    #handleClickItalic() {
        this.#toggleWrap(ITALIC_MARKER);
    }

    #handleClickSuperscript() {
        this.#toggleWrap(SUPERSCRIPT_MARKER);
    }

    #handleClickSubscript() {
        this.#toggleWrap(SUBSCRIPT_MARKER);
    }

    #toggleWrap(marker) {
        if (!this.textField) {
            this.#logErrorOnTextField();
            return;
        }
        const start = this.textField.selectionStart;
        const end = this.textField.selectionEnd;
        if (start === end) {
            // aucune sélection, on ne fait rien
            return;
        }
        const value = this.value;
        const markerLen = marker.length;
        const selected = value.slice(start, end);
        const before = value.slice(start - marker.length, start);
        const after = value.slice(end, end + marker.length);
        // marqueurs dans la sélection (**texte**)
        const hasMarkersInside = selected.startsWith(marker) && selected.endsWith(marker);
        // marqueurs avant/après sélection (**|texte|**)
        const hasMarkersOutside = before === marker && after === marker;
        let newText, newStart, newEnd;
        if (hasMarkersInside || hasMarkersOutside) {
            // supprime le markdown dans la sélection
            const textContent = hasMarkersInside
                    ? selected.slice(markerLen, selected.length - markerLen)
                    : selected;
            const deleteStart = hasMarkersOutside ? start - markerLen : start;
            const deleteEnd = hasMarkersOutside ? end + markerLen : end;
            // supprime le markdown hors sélection (si présent)
            newText = value.slice(0, deleteStart) + textContent + value.slice(deleteEnd);
            newStart = deleteStart;
            newEnd = newStart + textContent.length;
        } else {
            // ajoute le markdown
            const wrapped = marker + selected + marker;
            newText = value.slice(0, start) + wrapped + value.slice(end);
            newStart = start;
            newEnd = start + wrapped.length;
        }
        this.textField.value = newText;
        this.textField.focus();
        this.textField.selectionStart = newStart;
        this.textField.selectionEnd = newEnd;
        this.textField.dispatchEvent(new Event('input', {bubbles: true}));
    }

    #logErrorOnTextField() {
        console.error("Le champ texte n'est pas rendu/accessible.");
    }
}

customElements.define('sidp-text-editor', SidpTextEditor);