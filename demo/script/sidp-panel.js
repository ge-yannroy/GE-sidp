// on crée une fonction pour éviter une erreur quand on recharge ce script
// (en cas de plusieurs clics dans le menu correspondant)
function registerPanelButtonEvent() {
    document.getElementById('panel-button').addEventListener('click', () => {
        document.getElementById('#panel').toggle();
    });
}
registerPanelButtonEvent();
