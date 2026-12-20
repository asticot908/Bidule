// Prépare la publication d'un APK : node outils/publier.mjs Bidulo.apk edition.pem
// edition.pem est la clé d'édition, à garder pour toi : le serveur refuse toute version qui n'est pas signée avec elle.
// puis : git add -A maj && git commit -m "Bidulo 1.x" && git push. Le serveur du jeu regarde ce dépôt et prévient les joueurs.
// L'APK est coupé en morceaux : un jeu déjà installé ne télécharge que ceux qu'il n'a pas. Mêmes coupures que dans l'application.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'fs'; import { createHash, createPrivateKey, sign } from 'crypto'; import { inflateRawSync } from 'zlib';
const pem = process.argv[3] || process.env.BIDULO_EDITION; if (!pem) throw new Error('Il manque la clé : node outils/publier.mjs Bidulo.apk edition.pem'); const cle = createPrivateKey(readFileSync(pem));
const b = readFileSync(process.argv[2]), sha = x => createHash('sha256').update(x).digest('hex'), n = b.length;
let e = n - 22; while (e >= 0 && b.readUInt32LE(e) !== 0x06054b50) e--; if (e < 0) throw new Error("Ce fichier n'est pas un APK.");
let q = b.readUInt32LE(e + 16); const C = [0, n]; let v = null;
for (let i = b.readUInt16LE(e + 10); i--;) {
  const m = b.readUInt16LE(q + 10), z = b.readUInt32LE(q + 20), a = b.readUInt16LE(q + 28), l = b.readUInt32LE(q + 42), s = l + 30 + b.readUInt16LE(l + 26) + b.readUInt16LE(l + 28);
  if (b.toString('utf8', q + 46, q + 46 + a) === 'assets/www/version.json') { const r = b.subarray(s, s + z); v = JSON.parse(m ? inflateRawSync(r) : r); }
  if (z >= 262144) C.push(s, s + z); q += 46 + a + b.readUInt16LE(q + 30) + b.readUInt16LE(q + 32);
}
if (!v) throw new Error("Cet APK n'est pas une version de Bidulo qui se met à jour seule (1.3 ou plus).");
C.sort((x, y) => x - y); const pieces = []; for (let i = 1; i < C.length; i++) for (let o = C[i - 1]; o < C[i]; o += 1048576) pieces.push([o, Math.min(1048576, C[i] - o)]);
const M = new URL('../maj/', import.meta.url), P = new URL('pieces/', M); mkdirSync(P, { recursive: true });
const avant = existsSync(new URL('maj.json', M)) ? JSON.parse(readFileSync(new URL('maj.json', M))) : { code: 0 }; if (v.code < avant.code) throw new Error(`La version ${avant.nom} est déjà publiée, et plus récente.`);
const L = pieces.map(([o, l]) => [sha(b.subarray(o, o + l)), l]), ai = new Set(readdirSync(P)), bon = new Set(L.map(k => k[0])); let neufs = 0, poids = 0;
pieces.forEach(([o, l], i) => { if (!ai.has(L[i][0])) { writeFileSync(new URL(L[i][0], P), b.subarray(o, o + l)); ai.add(L[i][0]); neufs++; poids += l; } }); for (const f of ai) if (!bon.has(f)) rmSync(new URL(f, P));
const sig = sign(null, Buffer.from(`bidulo|${v.code}|${v.nom}|${n}|${sha(b)}`), cle).toString('base64');
writeFileSync(new URL('maj.json', M), JSON.stringify({ code: v.code, nom: v.nom, notes: v.annonce || v.notes || [], l: v.l, taille: n, sha: sha(b), sig, pieces: L }) + '\n'); console.log(`Bidulo ${v.nom} : ${L.length} morceaux, dont ${neufs} nouveaux (${(poids / 1e6).toFixed(1)} Mo)`);
