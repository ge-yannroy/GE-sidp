import {expect, fixture, oneEvent} from '@open-wc/testing';
import {html} from 'lit/static-html.js';
import {SidpCombobox} from '../../src/components/sidp-combobox/sidp-combobox.js';

suite('sidp-combobox', () => {

    if (!/chrome|chromium|crios/i.test(navigator.userAgent)) {
        console.log('Tests ignorés : actuellement, seuls les navigateurs Chromium' +
                ' supportent l\'API popover utilisée dans sidp-combobox.');
        return;
    }

    test('est défini', async () => {
        const combobox = await fixture(html`
            <sidp-combobox label="OS préféré" placeholder="Indiquer l'OS préféré">
                <sidp-combobox-option value="windows11">Windows 11</sidp-combobox-option>
                <sidp-combobox-option value="debian">Linux Debian</sidp-combobox-option>
                <sidp-combobox-option value="macOs14">Mac OS 14</sidp-combobox-option>
            </sidp-combobox>
        `);
        expect(combobox).to.be.instanceOf(SidpCombobox);
    });

    test('est accessible', async () => {
        const combobox = await fixture(html`
            <sidp-combobox label="Test">
                <sidp-combobox-option value="value1">Value 1</sidp-combobox-option>
                <sidp-combobox-option value="value2">Value 2</sidp-combobox-option>
            </sidp-combobox>
        `);
        await expect(combobox).to.be.accessible();
    });

    test('le clic sur le champ texte ouvre l\'autocomplete', async () => {
        const testDom = await getTestDom();
        const sidpCombobox = testDom.querySelector('sidp-combobox');
        const sidpTextField = sidpCombobox.textField;
        expect(sidpCombobox.open).to.be.false;
        setTimeout(() => sidpTextField.click());
        await oneEvent(sidpTextField, 'click');
        expect(sidpCombobox.open).to.be.true;
    });

    test('filtre les options en fonction de la valeur du champ texte', async () => {
        const testDom = await getTestDom();
        const sidpCombobox = testDom.querySelector('sidp-combobox');
        const sidpTextField = sidpCombobox.textField;
        setTimeout(() => {
            sidpTextField.value = 'win';
            const event = new Event('input', {bubbles: true, composed: true});
            sidpTextField.dispatchEvent(event);
        });
        await oneEvent(sidpTextField, 'input');
        // on filtre sur la valeur "win", ce qui va causer les deux autres options d'être hidden
        expect(sidpCombobox._options.filter(option => option.hidden).length).to.equal(2);
        setTimeout(() => {
            sidpTextField.value = 'sidp';
            const event = new Event('input', {bubbles: true, composed: true});
            sidpTextField.dispatchEvent(event);
        });
        await oneEvent(sidpTextField, 'input');
        // on filtre sur la valeur "sidp", aucune option ne contient ce texte
        expect(sidpCombobox._options.filter(option => option.hidden).length).to.equal(3);
        // et l'autocomplete sera fermé, car aucune option à afficher
        expect(sidpCombobox.open).to.be.false;
    });

    test('parcours les options quand on appuie sur les flèches UP et DOWN', async () => {
        const testDom = await getTestDom();
        const sidpCombobox = testDom.querySelector('sidp-combobox');
        const sidpTextField = sidpCombobox.textField;
        const pressArrowUpEvent = new KeyboardEvent('keydown', {'keyCode': 38});
        const pressArrowDownEvent = new KeyboardEvent('keydown', {'keyCode': 40});
        setTimeout(() => {
            sidpTextField.dispatchEvent(pressArrowDownEvent);
        });
        await oneEvent(sidpTextField, 'keydown');
        // l'event ouvre l'autocomplete
        expect(sidpCombobox.open).to.be.true;
        // un event "bas", la 1ère option est active
        expect(sidpCombobox._options[0].active).to.be.true;
        setTimeout(() => {
            for (let i = 0; i < 2; i++) {
                sidpTextField.dispatchEvent(pressArrowUpEvent);
            }
        });
        await oneEvent(sidpTextField, 'keydown');
        // deux events "haut" depuis la première option (sur 3),
        // on retourne en bas de la liste pour être sur la 2ème option
        expect(sidpCombobox._options[1].active).to.be.true;
        setTimeout(() => {
            for (let i = 0; i < 2; i++) {
                sidpTextField.dispatchEvent(pressArrowDownEvent);
            }
        });
        await oneEvent(sidpTextField, 'keydown');
        // deux events "bas" depuis la 2ème option (sur 3),
        // on retourne en haut de la liste pour être sur la première option
        expect(sidpCombobox._options[0].active).to.be.true;
        // il n'y a qu'une option active pendant le parcours des options
        expect(sidpCombobox._options.filter(option => option.active).length).to.equal(1);
    });

    test('peut sélectionner une option en appuyant sur la touche ENTER', async () => {
        const testDom = await getTestDom();
        const sidpCombobox = testDom.querySelector('sidp-combobox');
        const sidpTextField = sidpCombobox.textField;
        const pressArrowDownEvent = new KeyboardEvent('keydown', {'keyCode': 40});
        const pressEnterEvent = new KeyboardEvent('keydown', {'keyCode': 13});
        setTimeout(() => {
            sidpTextField.dispatchEvent(pressArrowDownEvent);
        });
        await oneEvent(sidpTextField, 'keydown');
        // l'event ouvre l'autocomplete
        expect(sidpCombobox.open).to.be.true;
        // un event "bas", la première option est active
        expect(sidpCombobox._options[0].active).to.be.true;
        setTimeout(() => {
            sidpTextField.dispatchEvent(pressEnterEvent);
        });
        await oneEvent(sidpTextField, 'keydown');
        // la première option est sélectionnée
        expect(sidpCombobox._options[0].selected).to.be.true;
        // aucune option active quand on sélectionne une option
        expect(sidpCombobox._options.filter(option => option.active).length).to.equal(0);
    });

    test('peut sélectionner une option en cliquant dessus', async () => {
        // ne teste que le click sur l'option directement, sans déplier l'autocomplete (pour plus de simplicité)
        const testDom = await getTestDom();
        const sidpCombobox = testDom.querySelector('sidp-combobox');
        const sidpComboboxOption = testDom.querySelector('sidp-combobox-option');
        setTimeout(() => sidpComboboxOption.click());
        await oneEvent(sidpComboboxOption, 'click');
        // la première option est sélectionnée
        expect(sidpCombobox._options[0].selected).to.be.true;
    });

    test('ferme l\'autocomplete en appuyant sur ESCAPE', async () => {
        const testDom = await getTestDom();
        const sidpCombobox = testDom.querySelector('sidp-combobox');
        const sidpTextField = sidpCombobox.textField;
        const pressArrowDownEvent = new KeyboardEvent('keydown', {'keyCode': 40});
        const pressEscapeEvent = new KeyboardEvent('keydown', {'keyCode': 27});
        setTimeout(() => {
            sidpTextField.dispatchEvent(pressArrowDownEvent);
        });
        await oneEvent(sidpTextField, 'keydown');
        // l'event ouvre l'autocomplete
        expect(sidpCombobox.open).to.be.true;
        // un event "bas", la première option est active
        expect(sidpCombobox._options[0].active).to.be.true;
        setTimeout(() => {
            sidpTextField.dispatchEvent(pressEscapeEvent);
        });
        await oneEvent(sidpTextField, 'keydown');
        // l'event ferme l'autocomplete
        expect(sidpCombobox.open).to.be.false;
    });

    async function getTestDom() {
        return fixture(html`
            <div>
                <sidp-combobox label="OS préféré" placeholder="Indiquer l'OS préféré">
                    <sidp-combobox-option value="windows11">Windows 11</sidp-combobox-option>
                    <sidp-combobox-option value="debian">Linux Debian</sidp-combobox-option>
                    <sidp-combobox-option value="macOs14">Mac OS 14</sidp-combobox-option>
                </sidp-combobox>
            </div>
        `);
    }
});
