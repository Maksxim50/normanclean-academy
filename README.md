# 🎓 Normanclean Academy

**Catalogue numerique interactif** de tutoriels, procedures et documents pour les agences Normanclean.
Une interface moderne facon « mini Netflix » de la formation interne : recherche instantanee,
filtres par categorie, cartes elegantes, mode sombre, favoris, et donnees facilement modifiables
dans un simple fichier.

> Construit avec **React + Vite + Tailwind CSS**. Aucun serveur ni base de donnees requis :
> le site est 100 % statique et s'heberge **gratuitement** sur GitHub Pages ou Cloudflare Pages.

---

## 📋 Sommaire

1. [Ce dont vous avez besoin](#1-ce-dont-vous-avez-besoin)
2. [Lancer le projet sur votre ordinateur](#2-lancer-le-projet-sur-votre-ordinateur)
3. [Ajouter un nouveau tutoriel](#3-ajouter-un-nouveau-tutoriel)
4. [Mettre le site en ligne gratuitement](#4-mettre-le-site-en-ligne-gratuitement)
5. [Organisation des fichiers](#5-organisation-des-fichiers)
6. [Questions frequentes](#6-questions-frequentes)

---

## 1. Ce dont vous avez besoin

Un seul logiciel a installer : **Node.js** (il contient `npm`, l'outil qui installe et lance le projet).

1. Allez sur 👉 https://nodejs.org
2. Telechargez la version **LTS** (le gros bouton de gauche).
3. Installez-la en cliquant « Suivant » jusqu'au bout.

Pour verifier que tout est bon, ouvrez un **terminal** :
- **Windows** : menu Demarrer → tapez `PowerShell` → Entree.
- **Mac** : ouvrez l'app `Terminal`.

Puis tapez :

```bash
node --version
```

Si un numero s'affiche (ex : `v20.x.x`), c'est parfait. ✅

---

## 2. Lancer le projet sur votre ordinateur

> 💡 Une seule fois : il faut « installer les dependances ». Ensuite, lancer le site prend 2 secondes.

**Etape 1 — Ouvrir le dossier du projet dans le terminal**

```bash
cd chemin/vers/shiva-academy
```

(Sous Windows, vous pouvez faire un clic droit sur le dossier → « Ouvrir dans le terminal ».)

**Etape 2 — Installer les dependances (la 1re fois uniquement)**

```bash
npm install
```

Patientez 1 a 2 minutes : npm telecharge tout ce qu'il faut (cree un dossier `node_modules`).

**Etape 3 — Demarrer le site**

```bash
npm run dev
```

Une adresse s'affiche, du type :

```
  ➜  Local:   http://localhost:5173/
```

Ouvrez cette adresse dans votre navigateur (Ctrl + clic sur le lien). 🎉
Le site se recharge tout seul a chaque modification de fichier.

**Pour arreter le site** : revenez dans le terminal et appuyez sur `Ctrl + C`.

| Commande | A quoi ca sert |
| --- | --- |
| `npm install` | Installe les dependances (une seule fois). |
| `npm run dev` | Lance le site en local pour travailler dessus. |
| `npm run build` | Construit la version finale (dossier `dist`) pour la mise en ligne. |
| `npm run preview` | Teste la version finale construite. |

---

## 3. Ajouter un nouveau tutoriel

Toutes les donnees sont dans **un seul fichier** facile a modifier :

```
src/data/tutorials.json
```

### La methode simple (recommandee) 🪄

1. Lancez le site (`npm run dev`) et allez sur la page **« Ajouter un tutoriel »**.
2. Remplissez le formulaire : un bloc de code se genere automatiquement a droite.
3. Cliquez sur **« Copier le code JSON »**.
4. Ouvrez `src/data/tutorials.json` et **collez le bloc juste apres le premier crochet `[`**,
   en ajoutant une **virgule** entre les blocs.
5. Enregistrez : le site se met a jour tout seul. ✅

### A quoi ressemble un tutoriel

```json
{
  "id": "pla-003",
  "title": "Gerer les jours feries dans le planning",
  "description": "Comment traiter les jours feries et la majoration des heures.",
  "category": "Planning",
  "tags": ["planning", "jours feries", "majoration"],
  "type": "video",
  "duration": "7 min",
  "level": "intermediaire",
  "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX",
  "content": "",
  "date": "2026-06-25",
  "featured": false,
  "views": 0
}
```

### Signification de chaque champ

| Champ | Description |
| --- | --- |
| `id` | Identifiant **unique** (jamais deux fois le meme). |
| `title` | Titre affiche sur la carte. |
| `description` | Phrase courte sous le titre. |
| `category` | Une des 10 categories (voir liste ci-dessous), **ecrite exactement**. |
| `tags` | Mots-cles entre crochets, ex : `["planning", "conges"]`. |
| `type` | `"video"`, `"pdf"`, `"lien"` ou `"texte"`. |
| `duration` | Duree estimee, ex : `"8 min"`. |
| `level` | `"debutant"`, `"intermediaire"` ou `"avance"`. |
| `url` | Adresse de la video / du PDF / du lien. |
| `content` | Le texte complet (**uniquement** pour le type `"texte"`, sinon `""`). |
| `date` | Date d'ajout au format `"AAAA-MM-JJ"`, ex : `"2026-06-25"`. |
| `featured` | `true` pour « a la une », sinon `false`. |
| `views` | Nombre de vues (classement « populaires »). Mettez `0`. |

**Les 10 categories disponibles** (a recopier exactement) :
`Gestion d'agence`, `Recrutement`, `RH`, `Planning`, `Facturation`, `Commercial`,
`Relation client`, `Intervenantes`, `Logiciel metier`, `Procedures internes`.

> ⚠️ **Regles d'or du format JSON**
> - Chaque tutoriel est entoure d'accolades `{ }` et separe du suivant par une **virgule**.
> - Le **dernier** tutoriel de la liste **n'a pas** de virgule apres son `}`.
> - Tous les textes sont entre **guillemets droits** `"..."`.
> - Pour un retour a la ligne dans un texte, ecrivez `\n`.

---

## 4. Mettre le site en ligne gratuitement

Deux options, toutes les deux **gratuites**. Choisissez celle que vous preferez.

### Option A — Cloudflare Pages (la plus simple, recommandee)

1. Envoyez le projet sur **GitHub** (voir l'encadre plus bas si vous ne l'avez pas encore fait).
2. Creez un compte gratuit sur https://pages.cloudflare.com
3. Cliquez **« Create application »** → **« Connect to Git »** → choisissez votre depot.
4. Renseignez ces deux reglages :
   - **Build command** : `npm run build`
   - **Build output directory** : `dist`
5. Cliquez **« Save and Deploy »**. En 1-2 minutes, votre site est en ligne 🎉
   (adresse du type `https://shiva-academy.pages.dev`).

A chaque fois que vous mettez a jour le code sur GitHub, le site se met a jour tout seul.

### Option B — GitHub Pages (deja pre-configure)

Ce projet contient deja un fichier `.github/workflows/deploy.yml` qui publie le site
automatiquement. Il suffit de :

1. Envoyer le projet sur GitHub (encadre ci-dessous).
2. Sur GitHub, aller dans **Settings → Pages**.
3. Sous **« Build and deployment »**, choisir **Source : GitHub Actions**.
4. C'est fini. A chaque envoi de code sur la branche `main`, le site se reconstruit et se publie
   (adresse du type `https://votre-pseudo.github.io/shiva-academy/`).

<details>
<summary><b>📦 Comment envoyer le projet sur GitHub (premiere fois)</b></summary>

1. Creez un compte sur https://github.com puis un **nouveau depot** (« New repository »)
   nomme par exemple `shiva-academy`. Laissez-le **vide** (sans README).
2. Dans le terminal, a la racine du projet :

```bash
git init
git add .
git commit -m "Premiere version de Normanclean Academy"
git branch -M main
git remote add origin https://github.com/VOTRE-PSEUDO/shiva-academy.git
git push -u origin main
```

(Remplacez `VOTRE-PSEUDO` par votre identifiant GitHub.)

</details>

---

## 5. Organisation des fichiers

```
shiva-academy/
├── index.html               ← page de base
├── package.json             ← liste des dependances + commandes
├── vite.config.js           ← configuration de Vite
├── tailwind.config.js       ← couleurs et design (modifiable)
├── public/
│   └── favicon.svg          ← icone du site
└── src/
    ├── main.jsx             ← point de depart de l'application
    ├── App.jsx              ← navigation + pages
    ├── index.css            ← styles globaux
    ├── data/
    │   └── tutorials.json   ← ⭐ VOS DONNEES (a modifier ici)
    ├── pages/               ← les 4 pages (accueil, detail, ajouter, aide)
    ├── components/          ← briques reutilisables (carte, recherche...)
    ├── context/             ← theme sombre + favoris
    ├── hooks/               ← petites fonctions React reutilisables
    ├── lib/                 ← categories, niveaux, outils
    └── assets/              ← vos images
```

👉 **Dans 95 % des cas, vous ne toucherez qu'a un seul fichier : `src/data/tutorials.json`.**

---

## 6. Questions frequentes

**Le site est « casse » apres une modification du fichier de donnees ?**
C'est presque toujours une **virgule** en trop ou manquante, ou un **guillemet** oublie.
Annulez votre derniere modification (`Ctrl + Z`) et recommencez. Vous pouvez aussi coller votre
fichier sur https://jsonlint.com pour qu'il vous indique l'erreur.

**Comment changer les couleurs de Normanclean ?**
Dans `tailwind.config.js`, modifiez les codes couleur des sections `navy` (bleu fonce) et
`brand` (rose/violet).

**Ou changer le logo ou le nom ?**
Le logo (icone) est dans `public/favicon.svg`. Le nom « Normanclean Academy » s'edite dans
`src/components/Navbar.jsx` et `src/components/Footer.jsx`.

**Les favoris sont-ils partages entre utilisateurs ?**
Non, ils sont memorises uniquement dans le navigateur de chaque personne (localStorage).

---

Fait avec ❤️ pour les agences Normanclean.
