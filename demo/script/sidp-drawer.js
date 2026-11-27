document.querySelector('#demo-drawer-dismissible-topappbar').onNavigationIconClick(() => {
    document.querySelector('#demo-drawer-dismissible').toggle();
});

document.querySelector('#bt-open-drawer-exemple').addEventListener('click', () => {
    window.open('https://github.com/material-components/material-web/tree/mwc/packages/drawer', '_blank');
});
