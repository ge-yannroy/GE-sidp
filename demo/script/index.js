window.onload = () => {
    // charge le template HTML de la démo du composant au clic dans le menu
    document.querySelectorAll('sidp-list-item[data-component]').forEach(listItem => {
        listItem.addEventListener('click', async () => {
            const component = listItem.getAttribute('data-component');
            const response = await fetch(`/demo/${component}.html`);
            document.querySelector('main').innerHTML = await response.text();
            if (listItem.hasAttribute('data-has-script')) {
                // récupère le script JS spécifique au composant et l'ajoute au DOM
                const response2 = await fetch(`/demo/script/${component}.js`);
                const blob = await response2.blob();
                // création dans le DOM d'un nouvel élément script pour exécuter le JS spécifique au composant
                const objectURL = URL.createObjectURL(blob);
                const sc = document.createElement('script');
                const scriptId = 'component-script';
                sc.setAttribute('src', objectURL);
                sc.setAttribute('type', 'text/javascript');
                sc.setAttribute('id', scriptId);
                // suppression du script du composant précédent, s'il existe
                const previousComponentScript = document.head.querySelector(`#${scriptId}`);
                if (previousComponentScript) {
                    previousComponentScript.remove();
                }
                document.head.appendChild(sc);
            }
        });
    });
};