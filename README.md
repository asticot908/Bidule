# Bidulo

Jeu Android : photographie les objets et les animaux autour de toi, ils deviennent tes personnages de combat.

**[Télécharger le jeu](https://bidulo.asticot908.workers.dev)** (Android 8 ou plus récent)

Si Android le demande, autorise ton navigateur à installer des applications. Ensuite, tout se passe dans le jeu : il vérifie tout seul s'il existe une nouvelle version, l'annonce sur l'accueil, la télécharge et l'installe.

## Comptes et confidentialité

Le jeu se joue avec un identifiant et un mot de passe, sans e-mail. Ce que le serveur garde, et qui le voit : [page Confidentialité](https://bidulo.asticot908.workers.dev/confidentialite). Une question, ou un compte à effacer : [page Contact](https://bidulo.asticot908.workers.dev/contact).

## Publier une mise à jour

L'APK doit être signé avec la clé habituelle et avoir un numéro de version plus grand que le précédent. Deux façons de faire, au choix :

**Depuis la console.** Ouvre la console d'administration, onglet Versions, choisis l'APK, puis touche Publier. Rien à faire sur GitHub.

**Depuis ce dépôt.** Avec Node.js installé et la clé d'édition (`edition.pem`, gardée hors du dépôt) :

```sh
node outils/publier.mjs Bidulo.apk edition.pem
git add -A maj
git commit -m "Bidulo 1.x"
git push
```

Le serveur refuse toute version qui n'est pas signée avec cette clé : modifier ce dépôt ne suffit pas pour toucher les joueurs.

## Ce qu'il y a ici

- `maj/maj.json` : la dernière version, ses nouveautés, la liste de ses morceaux et sa signature.
- `maj/pieces/` : l'APK coupé en morceaux. Un jeu déjà installé ne télécharge que ceux qui ont changé.
- `web/` : des fichiers que le serveur vient chercher, reconnus par leur empreinte. Un fichier modifié est refusé.
- `outils/publier.mjs` : découpe un APK, le signe et met `maj/` à jour.

Ne mets jamais la clé de signature de l'APK ni `edition.pem` dans ce dépôt : il est public.
