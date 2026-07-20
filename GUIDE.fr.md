# Construire son site académique à partir de ce modèle

> **Avertissement sur cette traduction.**
> La version de référence de ce guide est la version anglaise :
> **[GUIDE.md](GUIDE.md)**. Le présent texte en est une traduction, faite à une
> date donnée, et rien ne garantit qu'elle ait suivi les modifications
> ultérieures de l'original.
>
> Traduction à jour au : **17 juillet 2026**.
>
> En cas de divergence entre les deux versions, **c'est la version anglaise qui
> fait foi**. Si une manipulation décrite ici ne fonctionne pas, vérifiez
> d'abord l'original : il est probable qu'il ait été corrigé et que la
> traduction ne l'ait pas été. Les libellés des menus de GitHub, de HAL et
> d'ORCID sont donnés en anglais, tels qu'ils apparaissent par défaut.

Guide destiné aux universitaires juristes. Il suppose que vous n'avez jamais
utilisé GitHub, que vous ignorez ce qu'est le HTML et que vous n'avez aucune
intention d'apprendre à programmer. Rien de tout cela ne pose de difficulté :
vous allez modifier des fichiers de texte qui comportent des chevrons.

Comptez **environ une heure trente** jusqu'à un site en ligne à votre nom.
L'essentiel de ce temps sera consacré à rédiger vos propres textes, seule partie
que personne ne peut faire à votre place.

---

## Ce que vous obtenez

Huit pages, une feuille de style, trois polices, et aucune machinerie.

Ni framework, ni étape de compilation, ni serveur, ni base de données, ni
extensions, ni thèmes, ni npm, ni mises à jour à installer : rien à maintenir et
rien qui puisse se casser. Ce sont des fichiers HTML dans un dossier. Quand vous
ouvrez `research.html`, vous voyez votre exposé de recherche au milieu de
quelques balises, et vous le modifiez. Dans dix ans, le site s'ouvrira toujours,
fonctionnera toujours, et n'aura toujours pas été piraté.

C'est toute la raison d'être de ce partage. Toutes les autres manières de faire
un site académique finissent par exiger que l'on s'en occupe. Celle-ci, non.

**La seule partie astucieuse :** la page des publications se met à jour seule.
Elle interroge votre fiche ORCID en direct, dans le navigateur du visiteur. Vous
déposez une publication une fois, dans HAL ou là où votre établissement
l'impose ; HAL alimente ORCID ; la page l'affiche. Vous ne touchez jamais à
votre site quand vous publiez.

**La seule maladresse assumée :** la barre de navigation est recopiée dans les
huit pages. Ajouter une page suppose donc de modifier huit fichiers. C'est le
prix de l'absence d'étape de compilation, et ce prix vaut d'être payé : une
étape de compilation, ce sont des outils, et les outils pourrissent.

---

## Deux parcours. Choisissez maintenant.

**Le parcours de base** vous donne le site. Navigateur uniquement. Aucun
terminal, aucune installation, aucune ligne de commande, jamais. **C'est celui
qu'il vous faut.** Lisez les parties 1 à 6, puis arrêtez-vous.

**Le parcours avancé** ajoute une chaîne de production du CV : un fichier
Markdown unique qui engendre le CV Word et le PDF vers lequel pointe votre site,
de sorte que les trois ne puissent plus diverger. Il exige un terminal et trois
logiciels. Il vit dans `cv-automation/`, avec sa propre notice.

Les deux parcours ne se touchent pas. Si vous n'ouvrez jamais `cv-automation/`,
votre site ne s'en apercevra pas : la page CV pointe vers un PDF, et la manière
dont ce PDF est arrivé là ne la regarde pas. **Si vous suivez le parcours de
base, vous pouvez vous arrêter à la fin de la partie 6 sans jamais rencontrer le
mot LibreOffice.**

---

## À propos de Claude, et de la méthode manuelle

Ce modèle a été construit avec Claude, et ce guide est écrit pour quelqu'un qui
s'en sert en parallèle, parce que c'est nettement plus rapide : les tâches
fastidieuses de ce travail sont exactement celles où un assistant excelle, et
les tâches intéressantes (ce que dit votre exposé de recherche) exactement
celles où il est inutile.

Là où Claude aide, vous trouverez un encadré :

> **Avec Claude.** Ce qu'il faut demander, et ce qu'il faut vérifier ensuite.

**Chacun de ces encadrés est facultatif.** L'étape qui le précède contient
toujours une manière complète de faire la même chose soi-même, avec un
navigateur et ses doigts. À aucun moment le chemin manuel ne s'interrompt. Si
vous n'utilisez pas Claude, ignorez les encadrés et suivez les étapes numérotées.

Un avertissement vaut pour tous : **vérifiez ce qui est produit.** Ce sont vos
pages, à votre nom, affirmant des choses sur vos travaux. Un assistant qui
invente avec aplomb une publication que vous n'avez pas écrite vous coûte plus
qu'il ne vous fait gagner. Relisez.

---

## Partie 1 — Obtenir une copie du modèle

1. Créez un compte gratuit sur [github.com](https://github.com) si vous n'en
   avez pas. Utilisez votre adresse institutionnelle ; aucune carte bancaire ne
   sera demandée.
2. Rendez-vous sur le dépôt du modèle.
3. Cliquez sur le bouton vert **Use this template**, puis **Create a new
   repository**.
4. Nommez-le **exactement** `votrepseudo.github.io`, en remplaçant `votrepseudo`
   par votre identifiant GitHub, en minuscules. Si votre identifiant est
   `mcurie`, le dépôt s'appelle `mcurie.github.io`. C'est ce nom exact qui
   déclenche la publication gratuite par GitHub.
5. Mettez-le en **Public**. Il doit l'être pour être publié. Il n'y a rien de
   secret dedans.
6. Cliquez sur **Create repository**.

Vous disposez de votre propre copie, avec son histoire propre commençant
aujourd'hui. Rien de ce que vous y ferez n'affectera le modèle ni son auteur.

> **Note : « Use this template » plutôt que « Fork ».** Un *fork* conserve un
> lien visible vers l'original et hérite de son historique ; une copie par
> modèle est véritablement la vôtre dès le premier *commit*.

---

## Partie 2 — Publier, avant d'avoir écrit un mot

Contre-intuitif, mais faites-le maintenant. Deux minutes, et disposer d'une
adresse en ligne à rafraîchir rend concrète chacune des étapes suivantes.

1. Dans votre nouveau dépôt, cliquez sur **Settings** (barre supérieure).
2. Cliquez sur **Pages** (colonne de gauche).
3. Sous **Source**, choisissez **Deploy from a branch**.
4. Branche : `main`. Dossier : `/ (root)`. Cliquez sur **Save**.
5. Patientez une minute ou deux, puis rechargez l'écran Settings > Pages.

Votre site est en ligne à l'adresse `https://votrepseudo.github.io`. Il affiche
« Your Name » et il est rempli du mot EDIT. C'est normal. Il est sur internet.

Si Pages était déjà activé à votre arrivée, c'est normal également : pour un
dépôt nommé `votrepseudo.github.io`, GitHub l'active souvent de lui-même.

**Une remarque sur le fonctionnement, qui vous évitera des perplexités.** Chaque
fois que vous enregistrez une modification sur GitHub, GitHub reconstruit et
republie le site, en une minute environ. Il n'y a ni bouton « publier » ni
téléversement. **Modifier le fichier, c'est publier.** D'où l'insistance de ce
guide sur la relecture avant enregistrement.

**Pourquoi les pages sont à la racine.** GitHub Pages ne publie que depuis la
racine du dépôt ou depuis un dossier nommé `/docs`, et rien d'autre. C'est
pourquoi `index.html` et ses voisins se trouvent à la racine, à côté de ce guide
et de la licence. Ces fichiers supplémentaires sont servis eux aussi, sans
inconvénient : personne n'ira jamais consulter `votrenom.eu/GUIDE.fr.md`. Une
fois l'installation terminée, vous pouvez supprimer `GUIDE.md`, `GUIDE.fr.md`,
les deux copies `.docx`, `LICENSE` et `cv-automation/` si vous préférez un dépôt
propre. Rien dans le site n'en dépend.

---

## Partie 3 — Modifier un fichier, seul geste à connaître

Tout le parcours de base tient dans ce geste, répété :

1. Cliquez sur un fichier de votre dépôt, par exemple `index.html`.
2. Cliquez sur l'**icône de crayon** en haut à droite.
3. Modifiez le texte.
4. Descendez en bas de page. Dans **Commit changes**, écrivez une courte note
   décrivant ce que vous avez fait, par exemple « ajout de ma biographie ». Ce
   n'est pas une formalité : c'est ainsi que vous retrouverez votre chemin si
   vous cassez quelque chose.
5. Cliquez sur **Commit changes**.

C'est tout. Attendez une minute et rechargez votre site.

**Ce qu'il faut modifier, et ce qu'il faut laisser.** Dans chaque fichier, vous
trouverez des lignes de ce genre :

```html
<p class="lede">Your Title<br>Your University<br>Your faculty or research unit</p>
```

Ce qui est entre chevrons, `<p class="lede">`, `<br>`, `</p>`, s'adresse au
navigateur. N'y touchez pas. Les mots situés entre ces balises sont les vôtres.
Modifiez-les.

Et des lignes comme celle-ci, qui vous sont adressées et restent invisibles pour
les visiteurs :

```html
<!-- EDIT: one sentence. This is what search engines show under your name. -->
```

Tout ce qui se trouve entre `<!--` et `-->` est un commentaire. Lisez-les : ils
indiquent à quoi sert chaque bloc. Supprimez-les une fois suivis, ou laissez-les.

**Si vous cassez une page**, et cela arrivera, GitHub conserve chaque version.
Cliquez sur le fichier, puis **History**, retrouvez la version de la veille et
recopiez le texte. Rien ne peut être perdu définitivement. Mieux vaut le savoir
avant de commencer.

> **Avec Claude.** Demandez-lui de lire une page et de vous expliquer chaque bloc
> avant d'y toucher. Ou donnez-lui votre CV et demandez-lui de remplir la section
> « Roles » dans la forme existante. Ce qu'il ne peut pas faire depuis une
> session, c'est enregistrer dans votre dépôt : il vous remet le texte, vous le
> collez dans l'éditeur GitHub. Cet écart est une qualité : rien n'atteint votre
> site public sans passer sous vos yeux.

---

## Partie 4 — Les huit pages, et leur fonction

Procédez dans cet ordre : du mécanique vers le difficile, l'élan joue pour vous.

### 4.1 `contact.html` — commencez ici, c'est le plus simple

Adresse institutionnelle, adresse postale de votre faculté, liens vers vos
profils. Dix minutes.

**Deux règles.** Utilisez votre **adresse institutionnelle**, non une adresse
personnelle : elle figure déjà dans l'annuaire de l'université, la publier ne
vous coûte donc rien que vous ayez encore, et elle survivra à n'importe quel
webmail. Utilisez l'**adresse postale de votre faculté**, jamais votre adresse
personnelle, même si vous travaillez chez vous. Cette page est indexée, aspirée
et recopiée.

Supprimez tout lien de profil que vous n'avez pas. Un lien vers une page SSRN
vide est pire que pas de lien.

### 4.2 `index.html` — la page d'accueil

Votre nom, votre titre, une photographie, un court paragraphe, vos fonctions.

Le court paragraphe mérite plus d'efforts que sa longueur ne le suggère : c'est
ce qu'un collègue lit avant de décider de vous écrire. Deux ou trois phrases sur
ce que vous faites réellement, et non la liste de vos fonctions : la rubrique
« Roles » en dessous s'en charge déjà.

**Images.** Deux fichiers : `headshot.jpg` (carré, environ 400 x 400) et
`hero.jpg` (large, environ 1600 x 600). Ce sont pour l'instant des
placeholders gris portant la mention REPLACE ME. Pour en remplacer un : cliquez
dessus dans le dépôt, puis sur le crayon, et téléversez le vôtre ; ou glissez
votre fichier dans le dépôt sous le même nom. Restez sous 300 Ko
environ, faute de quoi votre page sera lente sur un téléphone en amphi.

Pour supprimer l'image de bandeau, supprimez tout le bloc
`<div class="hero-banner">`. Pour supprimer le portrait, supprimez la ligne
`<img class="avatar" ...>`. La mise en page est prévue pour l'un et l'autre cas.

**Liens de profils et de thèmes.** Remplacez `0000-0000-0000-0000` par votre
ORCID, `YOUR_SCHOLAR_ID` par votre identifiant Google Scholar, etc. Les
commentaires du fichier indiquent d'où vient chaque valeur. Notez que votre
ORCID figure aussi dans le pied de page des huit pages.

### 4.3 `research.html` — l'exposé de recherche

Passé, présent, avenir. Cette forme est empruntée à un dossier de candidature ou
à un dossier d'HDR, et elle fonctionne : le lecteur voit une trajectoire plutôt
qu'un amas.

La rubrique **Future research** est celle que les collègues lisent réellement, et
celle que presque tous les sites académiques omettent. Écrivez-la.

> **Un piège, et la raison d'être de ce guide.** Les hébergeurs de diaporamas et
> de vidéos (Prezi, SlideShare, Canva) ajoutent un paramètre de suivi au lien
> qu'ils vous fournissent :
>
> ```
> https://prezi.com/view/AbCdEf/?referral_token=XXXXXXXXXXXX
> ```
>
> Ce jeton est attaché à **celui qui a engendré le lien**. Recopiez le lien d'un
> collègue en ne changeant que l'identifiant du diaporama, et chaque visiteur qui
> clique est porté au crédit de son compte. Collez vos propres liens, et
> **supprimez tout ce qui suit le `?`**. Le diaporama s'ouvre exactement pareil.
> Même règle pour les paramètres `utm_...` qui apparaissent quand on copie un
> lien depuis une lettre d'information.
>
> Ce n'est pas une hypothèse d'école : c'est ce qui survit le plus souvent à un
> copier-coller depuis le site de quelqu'un d'autre.

### 4.4 `publications.html` et `pubs.js` — la page qui s'entretient seule

**Vous n'inscrivez pas vos publications sur cette page.** Ouvrez `pubs.js`
et modifiez exactement une ligne :

```js
const ORCID_ID = "0000-0000-0000-0000";   // <-- EDIT: your ORCID iD
```

Enregistrez. Rechargez la page. Vos travaux apparaissent, groupés par année,
liés à leur DOI, du plus récent au plus ancien. Voilà toute la configuration.

**Mettez ensuite en place la chaîne qui l'alimente**, pour qu'elle reste juste
sans vous :

*Si vous déposez dans HAL (ce que la plupart des établissements français
imposent de toute façon) :*

1. Connectez-vous à HAL, ouvrez **Mon espace > Mon profil** (AuréHAL).
2. Trouvez la rubrique ORCID, reliez votre identifiant ORCID, autorisez HAL
   lorsque ORCID le demande.
3. Activez l'envoi de vos dépôts HAL vers ORCID.

*En filet de sécurité, que vous utilisiez HAL ou non :*

1. Connectez-vous sur [orcid.org](https://orcid.org).
2. Dans **Account settings > Trusted parties**, autorisez **Crossref Metadata
   Search**.
3. Les nouveaux articles indexés par Crossref sous votre ORCID vous sont alors
   proposés automatiquement.

Résultat : vous déposez une fois, et votre site suit. Les libellés des menus de
ces deux sites changent tous les ans ou deux ; la forme de la tâche, non.

**La liste de repli.** Plus bas dans `pubs.js` se trouve une courte liste
`FALLBACK`, affichée uniquement si ORCID est injoignable (le service tombe
parfois, et certains réseaux universitaires le bloquent). Son rôle est d'éviter
qu'un lecteur tombe sur une page vide. Mettez-y trois ou quatre travaux
principaux, puis oubliez-la.

**Si vos publications n'apparaissent jamais**, la cause habituelle est que vos
travaux ORCID sont privés : ORCID en met certains par défaut sur « Only me ».
Ouvrez votre fiche, trouvez le réglage de visibilité de la section des travaux,
et mettez-le sur **Everyone**. La page ne peut lire que ce que le monde peut lire.

### 4.5 `teaching.html`

Formations, cours, encadrement doctoral.

**Un point n'est pas comme les autres.** Tout le reste du site, ce sont vos
données, que vous êtes libre de publier. Les noms de vos doctorants sont *leurs*
données. Demandez à chacun avant de le mentionner, et retirez un nom dès qu'on
vous le demande, sans discussion. Dans l'Union, c'est une question de RGPD, pas
seulement de courtoisie, même si la courtoisie est le meilleur des motifs.

La rubrique **Prospective doctoral candidates** est le paragraphe le plus utile
du site. Dites ce que vous cherchez et ce que vous n'encadrerez pas. Vous vous
épargnez un semestre de correspondance et vous leur épargnez une année.

### 4.6 `cv.html`

Un CV court en lignes date/contenu, plus un lien vers un PDF.

Pour ajouter une ligne, recopiez trois lignes. Pour en retirer une, supprimez
trois lignes. Voilà tout le mécanisme :

```html
<div class="cv-row">
  <div class="when">Since 2020</div>
  <div class="what">Professor of Law, Your University</div>
</div>
```

Le bouton **Download CV (PDF)** pointe vers `CV.pdf`. Exportez un PDF depuis
votre CV Word, nommez-le `CV.pdf`, téléversez-le dans le dépôt. Terminé. (Le
parcours avancé automatise précisément cette étape, et rien d'autre. Si vous ne
suivez pas ce parcours, exporter un PDF deux fois par an n'est pas un problème
qui mérite d'être résolu.)

Si vous n'avez pas de PDF, supprimez la ligne du bouton.

### 4.7 `engagement.html`

Science ouverte, enregistrements, médias. Le piège du paramètre de suivi vaut
pour chaque lien que vous y collerez.

### 4.8 `ai.html` — réfléchissez avant de la conserver

La page la plus intéressante, et la seule qui puisse vous nuire.

Pour : vous utilisez ces outils, vos étudiants assurément, et un exposé public de
la ligne que vous tracez vaut mieux qu'une charte que personne ne lit. Il vous
engage, aussi.

Contre : c'est un engagement public sur votre propre pratique, dans un débat qui
n'est pas tranché et parfois hostile. Si vous n'êtes pas prêt à défendre chaque
phrase devant un collègue qui ne pense pas comme vous sur l'IA, ne publiez pas
la phrase.

**Ne faites pas rédiger cette page par un modèle de langage.** Ce n'est pas une
question de goût : un exposé de votre pratique que vous n'avez pas écrit est un
exposé faux de votre pratique, publié sous votre nom. Si vous voulez la page,
écrivez-la vous-même, mal s'il le faut.

Pour supprimer la page : supprimez `ai.html` et retirez la ligne
`<a href="ai.html">` de la navigation dans les sept autres fichiers.

---

## Partie 5 — Avant d'en parler à quiconque : vérifiez deux fois

Le risque principal de tout cet exercice est qu'il subsiste dans vos fichiers
quelque chose qui appartient à quelqu'un d'autre. Partez du principe que vous
avez manqué quelque chose : au premier passage, c'est le cas de tout le monde.

**Dans votre dépôt, utilisez la recherche en haut de page pour chacun de ces
termes :**

| Rechercher | Pourquoi |
|---|---|
| `EDIT` | Chaque note laissée à votre intention. Il ne doit plus en rester, sauf choix délibéré. |
| `Your Name` | Le nom fictif du modèle. |
| `0000-0000-0000-0000` | L'ORCID fictif. Il figure dans le pied de page des huit pages et dans `pubs.js`. |
| `referral_token` | **Le terme important.** Tout lien de diaporama créditant quelqu'un d'autre. |
| `utm_` | Paramètres de suivi issus de liens recopiés. |
| `example.org` | Liens fictifs qui ne mènent nulle part. |
| `YOUR_SCHOLAR_ID`, `your-idhal`, `0000000` | Identifiants de profils fictifs. |

**Regardez ensuite le site lui-même, et non le code :**

- [ ] Ouvrez les huit pages sur votre téléphone. La navigation se replie, les
      images rétrécissent ; si quelque chose paraît anormal, ça l'est.
- [ ] Cliquez chaque lien, y compris les pastilles de profils. L'un d'eux mène au
      profil Scholar de quelqu'un d'autre. C'est toujours le cas.
- [ ] Vérifiez le pied de page de chaque page : on y oublie facilement l'ORCID.
- [ ] Vérifiez que l'adresse postale est celle de votre faculté, pas la vôtre.
- [ ] Relisez `ai.html` et `research.html` à voix haute. Ces pages affirment des
      choses sur vous.

> **Avec Claude.** C'est ici qu'il justifie vraiment sa place : donnez-lui accès à
> votre dépôt et demandez-lui de trouver chaque placeholder restant, chaque
> paramètre de suivi, et chaque lien pointant vers un domaine qui n'est pas le
> vôtre. Il est meilleur que vous à 18 heures pour la recherche exhaustive et
> fastidieuse de motifs. Puis faites quand même les recherches manuelles
> ci-dessus : deux passages par deux méthodes différentes, c'est tout l'intérêt.

---

## Partie 6 — Un nom de domaine (facultatif, environ 10 € par an)

`votrepseudo.github.io` est une adresse parfaitement respectable et vous pouvez
vous y tenir définitivement.

Si vous voulez `votrenom.eu` :

1. Achetez le domaine chez n'importe quel bureau d'enregistrement (OVH, Gandi,
   Namecheap).
2. Dans votre dépôt : **Settings > Pages > Custom domain**, saisissez le domaine,
   **Save**. GitHub vous indique les enregistrements DNS à créer.
3. Dans l'interface DNS de votre registrar, créez ces enregistrements. Pour un
   domaine apex (`votrenom.eu`), ce sont quatre enregistrements `A` pointant vers
   les adresses de GitHub. Pour `www`, un seul `CNAME` vers
   `votrepseudo.github.io`.
4. Patientez. La propagation DNS prend de dix minutes à une journée. Rien n'est
   cassé : c'est simplement lent.
5. Une fois le domaine confirmé par GitHub, cochez **Enforce HTTPS**. GitHub
   délivre le certificat gratuitement et le renouvelle indéfiniment.

Configurez à la fois l'apex et `www`, l'un redirigeant vers l'autre, afin qu'on
vous atteigne dans les deux cas.

**Vous avez terminé.** Tout ce qui suit relève du parcours avancé.

---

## Partie 7 — Le parcours avancé : la chaîne de production du CV

À lire seulement si ceci vous agace : un CV Word que vous modifiez, un PDF que
vous en avez exporté en mars, et un site pointant vers le PDF de l'an dernier.
Trois versions de votre CV, dont une publique et fausse.

La chaîne fait d'un fichier Markdown le maître et engendre les deux autres. Vous
modifiez `CV-Master.md`, lancez une commande, et obtenez un `.docx` mis en forme
et le `CV.pdf` vers lequel pointe votre site, la version précédente du `.docx`
étant horodatée et archivée.

**Ce que cela coûte, sans détour :** un terminal et trois logiciels (`bash`,
Node et LibreOffice). Il n'existe pas de version « navigateur seul », et je ne
prétendrai pas le contraire. Si vous n'avez pas de terminal et n'en voulez pas,
la seule solution réaliste est un assistant disposant d'un accès au shell (Claude
en mode Cowork) qui l'exécute pour vous, ce que fait l'auteur. C'est une réponse
véritable, mais elle rend ce parcours dépendant d'un outil que vous n'avez
peut-être pas et ne voulez peut-être pas.

Instructions complètes, prérequis et liste honnête des aspérités dans
**[`cv-automation/README.md`](cv-automation/README.md)** (en anglais). Ce script
a été écrit pour le CV d'une seule personne ; il a été découplé de ses chemins et
de ses noms de fichiers, mais n'a été éprouvé sur rien d'autre. Le vôtre trouvera
un recoin qu'il ne gère pas.

---

## Quand quelque chose ne va pas

| Ce que vous voyez | Ce que c'est |
|---|---|
| Le site n'apparaît pas du tout | Le dépôt n'est pas nommé exactement `votrepseudo.github.io`, ou il est privé, ou la source Pages n'est pas réglée. Voyez Settings > Pages. |
| Les modifications n'apparaissent pas | Attendez deux minutes et forcez le rechargement (Ctrl/Cmd + Maj + R). GitHub reconstruit à chaque commit, mais votre navigateur garde le cache. |
| La page s'affiche sans mise en forme | `style.css` a été renommé ou déplacé. Il doit rester à côté des fichiers HTML. |
| La page des publications reste sur « Loading… » | ORCID erroné dans `pubs.js`, ou travaux ORCID en privé. |
| La liste de repli s'affiche | ORCID injoignable, ou l'identifiant est resté fictif. |
| Une image manque | Nom de fichier discordant. `Headshot.JPG` n'est pas `headshot.jpg`. La casse compte. |
| Vous avez cassé une page | Fichier > History > version antérieure. Rien n'est jamais perdu. |

---

## Ce qu'il faut faire une fois par an

Inscrivez-le dans votre agenda en septembre, avec les autres tâches de rentrée.

- Relisez l'exposé de recherche. Il vieillit plus vite qu'on ne croit.
- Mettez à jour les fonctions dans `index.html` et `cv.html`.
- Refaites les recherches de placeholders de la partie 5. Ces choses reviennent.
- Vérifiez que vos doctorants consentent toujours à figurer.

Les publications ne demandent rien : c'est tout l'objet de la partie 4.4.

---

*Construit à partir d'un site en production par Lukas Rass-Masson. Sous licence
MIT : copiez, modifiez, publiez, sans demander. Les polices relèvent de la SIL
Open Font License, voir `fonts/FONT-LICENSES.md`. Si vous améliorez quelque
chose, une pull request est bienvenue sans être attendue.*
