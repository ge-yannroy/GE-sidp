// on crée une fonction pour éviter une erreur quand on recharge ce script
// (en cas de plusieurs clics dans le menu correspondant)
function registerChipRemoveEvent() {
    document.getElementById('input-chip-1').addEventListener('remove', updateRemoveInfo);
    document.getElementById('input-chip-2').addEventListener('remove', updateRemoveInfo);
    document.getElementById('input-chip-3').addEventListener('remove', updateRemoveInfo);
}

function updateRemoveInfo(event) {
    const chipRemoveinfo = document.querySelector('#chip-remove-info');
    chipRemoveinfo.innerHTML = `Vous venez de supprimer le chip : "${event.target.id}"`;
}

registerChipRemoveEvent();
