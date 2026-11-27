function testAlert() {
    let count = 0;

    document.getElementById('toast-button').addEventListener('click', () => {
        const alert = Object.assign(document.createElement('sidp-alert'), {
            type: 'success',
            hidden: true,
            closable: true,
            duration: 4000,
            innerHTML: `Message d'information n°${++count}.`
        });
        document.body.appendChild(alert);
        setTimeout(() => alert.toast());
    });
}

testAlert();
