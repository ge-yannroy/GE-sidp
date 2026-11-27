// on crée une fonction pour éviter une erreur quand on recharge ce script
// (en cas de plusieurs clics dans le menu correspondant)
function testButton() {
    let clickIncrement = 0;
    document.getElementById('button-filled-click').addEventListener('click', e => {
        const clickedElement = document.getElementById('button-clicked');
        clickedElement.innerText = `Vous avez cliqué ${++clickIncrement} fois !`;
        clickedElement.style.display = 'inline-block';
    });
}
testButton();
