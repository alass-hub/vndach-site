/* ==========================================================================
   Configuration du site.

   API_URL — adresse de base du backend PHP, SANS barre oblique finale.

   Exemple attendu, d'après vos journaux Cloud Run :
       https://backend-php-xxxxxxxx.europe-west1.run.app/tp-java/backend-php

   Deux façons de la renseigner, au choix :

     1. Variable d'environnement de build (recommandé sur Cloudflare Pages) :
        définir VITE_API_URL dans les réglages du projet. Rien à modifier ici.

     2. En dur, ci-dessous, dans REPLI. C'est accepté : cette adresse est de
        toute façon publique, puisque le navigateur du visiteur l'appelle.

   Tant qu'aucune des deux n'est renseignée, la page de suppression affiche un
   avertissement au lieu d'un formulaire qui échouerait sans explication.
   ========================================================================== */

const REPLI = 'https://backend-php-1028544272316.europe-west1.run.app';

const brut = REPLI;

/** Adresse de base, sans barre oblique finale. */
export const API_URL = String(brut).trim().replace(/\/+$/, '');

/** Faux tant que l'adresse n'est pas renseignée. */
export const API_CONFIGURED = API_URL.startsWith('http');
