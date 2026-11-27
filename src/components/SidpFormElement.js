import {LitElement} from "lit";

/**
 * Classe de base pour les composants custom de formulaire. Implémente FACE et Constraint Validation API.
 *
 * Les sous-classes DOIVENT implémenter la méthode validate().
 *
 * Pour toute méthode surchargée, il peut être nécessaire d'appeler la méthode parente, selon les besoins.
 */
export class SidpFormElement extends LitElement {

    static formAssociated = true;

    static properties = {
        name: {type: String, reflect: true},
        value: {type: String, reflect: true},
        disabled: {type: Boolean, reflect: true},
        required: {type: Boolean, reflect: true}
    };

    constructor() {
        super();
        this.name = '';
        this.value = '';
        this.disabled = false;
        this.required = false;
        /**
         * Utilisé pour afficher un message d'erreur custom via la méthode {@link setCustomValidity}.
         * @type {string}
         */
        this.customErrorMessage = '';
        /**
         * Utilisé pour afficher le statut de validité du composant à la soumission du formulaire.
         * @type {boolean}
         */
        this.showValidity = false;
        /**
         * Utilisé pour le reset du formulaire. Voir {@link formResetCallback}.
         * @type {string}
         */
        this.initialValue = this.getAttribute('value') ?? '';
        this._initInternals();
    }

    get internals() {
        this._initInternals();
        return this.privateInternals;
    }

    get form() {
        return this.internals.form;
    }

    get labels() {
        return this.internals.labels;
    }

    get validity() {
        return this.internals.validity;
    }

    get validationMessage() {
        return this.internals.validationMessage;
    }

    get willValidate() {
        return this.internals.willValidate;
    }

    firstUpdated(changed) {
        super.firstUpdated(changed);
        this._syncValidity();
        this.addEventListener('invalid', (e) => {
            e.preventDefault(); // empêche l'affichage des info-bulles natives d'erreurs de validation
            this.showValidity = true;
            this.reportValidity();
        });
    }

    requestUpdate(name, oldValue, options) {
        super.requestUpdate(name, oldValue, options);
        this.internals.setFormValue(this.value);
        // il arrive que cette méthode soit appelée avant que le composant n'ait eu le temps de se mettre à jour...
        this.getUpdateComplete().then(() => {
            this._syncValidity();
            if (this.showValidity) {
                this.reportValidity();
            }
        });
    }

    checkValidity() {
        return this.internals.checkValidity();
    }

    reportValidity() {
        return this.internals.reportValidity();
    }

    setCustomValidity(errorMessage) {
        // on ne définit le message que s'il est différent de celui déjà défini
        if (errorMessage !== this.customErrorMessage) {
            this.customErrorMessage = errorMessage;
            this._syncValidity();
        }
    }

    formResetCallback() {
        this.setCustomValidity('');
        this.showValidity = false;
        this.value = this.initialValue;
    }

    /**
     * Doit être implémentée par les composants enfants.
     *
     * Retourne un objet avec trois propriétés :
     * <ul>
     *     <li>flags : https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals/setValidity#flags</li>
     *     <li>message : https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals/setValidity#message</li>
     *     <li>anchor : https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals/setValidity#anchor</li>
     * </ul>
     *
     * Si l'état de validité n'est pas connu à l'appel de cette méthode, retourner un objet vide `{}`.
     *
     * Peut contenir une validation custom avec {@link setCustomValidity}.
     *
     * @return un objet de l'état de validité du composant
     */
    validate() {
        throw new Error('Implémente validate()');
    }

    _initInternals() {
        if (!this.privateInternals) {
            this.privateInternals = this.attachInternals();
        }
    }

    _syncValidity() {
        const {flags, message, anchor} = this.validate();
        const customError = !!this.customErrorMessage;
        const validationMessage = this.customErrorMessage || message;
        let validity = {};
        if (flags) {
            validity = {
                badInput: flags.badInput,
                patternMismatch: flags.patternMismatch,
                rangeOverflow: flags.rangeOverflow,
                rangeUnderflow: flags.rangeUnderflow,
                stepMismatch: flags.stepMismatch,
                tooLong: flags.tooLong,
                tooShort: flags.tooShort,
                typeMismatch: flags.typeMismatch,
                valueMissing: flags.valueMissing
            };
        }
        validity.customError = customError;
        this.internals.setValidity(validity, validationMessage, anchor);
    }
}