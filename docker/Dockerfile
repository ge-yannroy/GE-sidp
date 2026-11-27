##################################################################
# pré-condition :
# il faut tirer l'image de base sur votre système
# pour cela il faut,
# mettre une configuration de proxy dans votre docker-desktop
# (settings / resources / proxies)
# (CaD l'url de Cmtlm par example)
# et relancer Docker-desktop
#
# Pour tirer l'image de la base
# la commande est : docker pull node:18-bullseye-slim
#
##################################################################
# USAGE
# Construction de l'image
# -----------------------
# se placer dans le répertoire D:\workspace\DEVELOPPEUR-SIDP\shared\sidp-web-components
# et lancer
# docker build --build-arg HTTP_PROXY=http://host.docker.internal:8118 --build-arg HTTPS_PROXY=http://host.docker.internal:8118 -t sidp-web-components-image -f docker/Dockerfile .
#
# Note : Docker fournit un DNS spécial host.docker.internal qui résout
# l'adresse IP interne de la machine hôte (le pc local)
# Donc il faut laisser host.docker.internal et adapter si besoin le port au port du proxy (Cntlm)
#
# Utilisation de l'image pendant le DEV
# -------------------
# lancement de npm start
#
# docker run -it -p 8000:8000 -v D:/workspace/DEVELOPPEUR-SIDP/shared/sidp-web-components:/app sidp-web-components-image npm start
#
# Si on souhaite faire du debug dans l'image, faire un bash ainsi :
#-> docker run -it sidp-web-components-image bash
##################################################################
# Utilise la version spécifique de l'image officielle de Node.js Ubuntu
# la version Debian (celle par défaut) donne l'erreur
#  Error: ERROR: Playwright does not support firefox on debian12
FROM node:18-bullseye-slim

# Fixe la registry
#  au registry internet par defaut
RUN npm set registry https://registry.npmjs.org/

# définit les variables d'environnement HTTP_PROXY et HTTPS_PROXY
#dans l'image Docker construite à partir des valeurs fournies à la commande docker build.
ARG HTTP_PROXY
ARG HTTPS_PROXY
ENV HTTP_PROXY=$HTTP_PROXY
ENV HTTPS_PROXY=$HTTPS_PROXY

# Définit le répertoire de travail dans le conteneur
WORKDIR /app

# Définir NODE_ENV a dev
ENV NODE_ENV=dev

RUN npm config set strict-ssl true

# Copie le fichiers package.json mais pas le package-lock.json
# sinon les paquets vont être recherchés depuis registry.devops.etat-ge
COPY package.json ./

# Rend npm verbeux afin de controler son avancement plus facilement
RUN npm set loglevel verbose

# Installe tous les paquets
RUN npm install --loglevel verbose --prefer-offline

# Installe playwright et ses dépendances
RUN npx playwright install
RUN npx playwright install-deps

# Expose le port 8000
EXPOSE 8000


#############
# Nettoyage #
#############

# Refixe la registry
# à la celle de l'OCSIN
RUN npm set registry https://registry.devops.etat-ge.ch/ctinexus/repository/npm-all/

# Supprime les variables d'environnement pour le proxy
ENV HTTP_PROXY=""
ENV HTTPS_PROXY=""

# Refix niveau de journalisation par défaut de npm (qui est warn)
RUN npm config set loglevel warn
