// on crée une fonction pour éviter une erreur quand on recharge ce script
// (en cas de plusieurs clics dans le menu correspondant)
function testTabs() {
    document.getElementById('primary-tabs').addEventListener('change', event => {
        const tabChangeInfo = document.querySelector('#tab-change-info');
        tabChangeInfo.innerHTML = `Vous venez de sélectionner l'onglet : "${event.target.activeTab.id}"`;
    });
}
testTabs();