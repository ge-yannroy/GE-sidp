document.querySelector('#test-form').addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const spanTextValue = document.getElementById('sidp-text-value');
    spanTextValue.innerText = `Âge : ${formData.get('sidp-text')}`;
    spanTextValue.style.display = 'inline-block';

    const spanDecimalValue = document.getElementById('sidp-text-decimal-value');
    spanDecimalValue.innerText = `Décimal : ${formData.get('sidp-text-decimal')}`;
    spanDecimalValue.style.display = 'inline-block';

    const spanTextAvsValue = document.getElementById('sidp-text-avs-value');
    spanTextAvsValue.innerText = `N° AVS : ${formData.get('sidp-text-avs')}`;
    spanTextAvsValue.style.display = 'inline-block';

    const spanTextTelChValue = document.getElementById('sidp-text-tel-ch-value');
    spanTextTelChValue.innerText = `N° Téléphone Suisse : ${formData.get('sidp-text-tel-ch')}`;
    spanTextTelChValue.style.display = 'inline-block';

    const spanTextTelFrValue = document.getElementById('sidp-text-tel-fr-value');
    spanTextTelFrValue.innerText = `N° Téléphone Français : ${formData.get('sidp-text-tel-fr')}`;
    spanTextTelFrValue.style.display = 'inline-block';

    const spanTextIbanChValue = document.getElementById('sidp-text-iban-ch-value');
    spanTextIbanChValue.innerText = `IBAN : ${formData.get('sidp-text-iban-ch')}`;
    spanTextIbanChValue.style.display = 'inline-block';

    const spanCheckboxValue = document.getElementById('checkbox-value');
    spanCheckboxValue.innerText = `Checkbox : ${formData.getAll('sidp-checkbox')}`;
    spanCheckboxValue.style.display = 'inline-block';

    const spanRadioValue = document.getElementById('radio-value');
    spanRadioValue.innerText = `Option : ${formData.get('sidp-radio')}`;
    spanRadioValue.style.display = 'inline-block';

    const spanSelectValue = document.getElementById('select-value');
    spanSelectValue.innerText = `Sélecteur : ${formData.get('select-input')}`;
    spanSelectValue.style.display = 'inline-block';

    const spanSelectAutoValue = document.getElementById('combo-value');
    spanSelectAutoValue.innerText = `Sélecteur Autocomplete : ${formData.get('combo-input')}`;
    spanSelectAutoValue.style.display = 'inline-block';

    const spanStartPeriodValue = document.getElementById('startPeriod-value');
    spanStartPeriodValue.innerText = `Start Period : ${formData.get('startPeriod-input')}`;
    spanStartPeriodValue.style.display = 'inline-block';
});
