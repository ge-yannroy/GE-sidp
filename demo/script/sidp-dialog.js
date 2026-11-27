// on crée une fonction pour éviter une erreur quand on recharge ce script
// (en cas de plusieurs clics dans le menu correspondant)
function testDialog() {
    // dialog par défaut
    document.querySelector('#bt-open-dialog-default').addEventListener('click', async () => {
        await document.querySelector('#dialog-demo-default').show();
    });

    // dialog avec valeur retournée
    const dialogWithReturnValue = document.querySelector('#dialog-return-value-demo');
    dialogWithReturnValue.addEventListener('closed', () => {
        const spanDialogResult = document.querySelector('#dialog-return-value-return-value');
        spanDialogResult.innerHTML = `Vous avez cliqué sur : "${dialogWithReturnValue.returnValue}"`;
        spanDialogResult.style.display = 'inline-block';
    });
    document.querySelector('#bt-open-dialog-return-value').addEventListener('click', async () => {
        await dialogWithReturnValue.show();
    });

    // dialog modal
    document.querySelector('#bt-open-dialog-modal').addEventListener('click', async () => {
        await document.querySelector('#dialog-demo-modal').show();
    });
}
testDialog();
