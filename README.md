# Bidulo

Jeu Android : photographie les objets et les animaux autour de toi, ils deviennent tes personnages de combat.

**[Télécharger le jeu](https://bidulo.asticot908.workers.dev)** (Android 8 ou plus récent)

Si Android le demande, autorise ton navigateur à installer des applications. Ensuite, tout se passe dans le jeu : il vérifie tout seul s'il existe une nouvelle version, l'annonce sur l'accueil, la télécharge et l'installe.

## Publier une mise à jour

L'APK doit être signé avec la clé habituelle et avoir un numéro de version plus grand que le précédent. Deux façons de faire, au choix :

**Depuis un téléphone.** Ouvre le lien de publication privé, choisis l'APK, puis touche Publier. Rien à faire sur GitHub.

**Depuis ce dépôt.** Avec Node.js installé :

```sh
node outils/publier.mjs Bidulo.apk
git add -A maj
git commit -m "Bidulo 1.x"
git push
```

Les joueurs sont prévenus dans les minutes qui suivent.

## Ce qu'il y a ici

- `maj/maj.json` : la dernière version, ses nouveautés et la liste de ses morceaux.
- `maj/pieces/` : l'APK coupé en morceaux. Un jeu déjà installé ne télécharge que ceux qui ont changé.
- `outils/publier.mjs` : découpe un APK et met `maj/` à jour.

Ne mets jamais la clé de signature ni la clé de publication dans ce dépôt : il est public.
