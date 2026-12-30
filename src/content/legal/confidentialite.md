# Politique de confidentialité - Braiz

**Dernière mise à jour : 30 décembre 2026**

Braiz est une application mobile qui permet de partager des dépenses entre amis et de suivre qui doit quoi à qui. Cette politique explique quelles données sont collectées, pourquoi, qui y a accès et combien de temps elles sont conservées.

Elle est écrite pour être lue. Si un point n'est pas clair, écris à contact@getbraiz.com.

---

## 1. Qui est responsable de tes données

Le responsable du traitement est la société **BRAIZ**, société par actions simplifiée au capital de 1 000 euros, immatriculée au registre du commerce et des sociétés de Paris sous le numéro 132 272 956, dont le siège est situé 6 rue d'Armaillé, 75017 Paris, éditrice de l'application Braiz. Elle est représentée par son président, Maël Mercier.

Contact : **contact@getbraiz.com**

Braiz est actuellement distribuée en beta ouverte, dans une version de pré-lancement.

---

## 2. Les données collectées

### Ton compte

- **Adresse e-mail** - nécessaire pour créer le compte et t'y connecter
- **Nom d'affichage** - celui que voient les autres membres de tes groupes
- **Photo de profil** - si tu en ajoutes une, elle est facultative
- **Date de création du compte**

La connexion se fait par **code à usage unique envoyé par e-mail**, ou avec **Sign in with Apple**. Tu n'as aucun mot de passe à créer ni à retenir.

Quand tu te connectes avec Apple, Apple transmet à Braiz un **identifiant de compte propre à cette application**, ton **adresse e-mail** et, **à la première connexion uniquement**, ton **prénom et ton nom**. Apple ne transmet ton nom qu'une seule fois : Braiz l'enregistre alors comme nom d'affichage, et ne le redemande jamais.

Si tu choisis **« Masquer mon adresse e-mail »**, Apple ne communique pas ton adresse réelle. Braiz reçoit à la place une adresse relais en `@privaterelay.appleid.com`, qui transfère les messages vers ta vraie boîte sans que Braiz la connaisse. C'est la seule adresse que Braiz détient, et elle est traitée comme n'importe quelle autre adresse e-mail.

### Tes groupes et tes dépenses

- **Groupes** - nom, emoji, liste des membres, qui a créé le groupe
- **Dépenses** - montant, description, date, emoji, note libre et, pour une dépense dans une autre devise, la devise, le montant d'origine et le taux
- **Justificatifs** - les photos de tickets que tu ajoutes à une dépense
- **Répartitions** - la part de chaque personne sur chaque dépense, en euros et dans la devise d'origine s'il y en a une
- **Remboursements** - qui a remboursé qui, quel montant, quand

Quand tu enregistres une dépense dans une autre devise, Braiz enregistre avec elle la devise, le montant et les parts dans cette devise, et le taux utilisé, pour que les membres du groupe puissent la voir et la modifier dans cette devise. L'application garde aussi sur ton téléphone le dernier taux que tu as indiqué pour chaque devise et la devise de ta dernière dépense dans chaque groupe, pour préremplir la suivante.

### Le scan de tickets

Quand tu ajoutes une dépense, tu peux **scanner un ticket de caisse** au lieu de taper le montant. Cette fonction est facultative : tu peux toujours tout saisir à la main.

- **La photo du ticket** est envoyée à **Anthropic**, un service d'intelligence artificielle, qui la lit et renvoie l'enseigne, la date, la devise et le total. L'enseigne et la date remplissent le formulaire, avec le total quand l'application peut le reprendre : pour certaines devises, comme le yen, elle te laisse le saisir. Si la devise n'a pas été lue, l'application garde celle affichée à l'écran et te demande de la vérifier. Pour un ticket dans une autre devise, l'application convertit le total en euros au taux de la Banque centrale européenne livré avec elle, dont elle affiche la date, ou au taux que tu indiques, qu'elle reprend ensuite pour cette devise. C'est à toi de relire le tout avant d'enregistrer la dépense.
- **Braiz ne garde pas cette photo sur ses serveurs** : elle passe par le serveur de Braiz sans y être enregistrée, ni dans la base, ni dans le stockage, ni dans les journaux techniques. Si tu veux un justificatif, ajoute toi-même une photo du ticket à la dépense.
- **Un compteur des scans** sert à limiter leur nombre : pour chaque scan, la date et l'heure, le groupe, ton compte et son résultat (réussi ou non). Il ne contient ni l'image ni ce qui a été lu.

Avant ton premier scan, l'application te prévient que la photo part chez Anthropic, aux États-Unis, et te demande de confirmer. Évite de scanner un ticket qui porte des informations que tu ne veux pas transmettre, comme ton nom, les chiffres de ta carte bancaire ou un numéro de carte de fidélité.

### Tes coordonnées bancaires

- **IBAN** - facultatif, saisi par toi dans l'application
- **Nom du titulaire du compte** - facultatif lui aussi, saisi avec l'IBAN

Le nom demandé est celui qui figure exactement sur ton compte bancaire, et non ton nom d'affichage : depuis le 9 octobre 2025, les banques de la zone euro vérifient que le nom saisi par la personne qui fait un virement correspond bien à celui du compte. Avec un autre nom, elle recevrait une alerte au moment de te rembourser.

Si tu n'as pas encore ajouté d'IBAN, un membre d'un groupe que tu partages peut te le demander depuis l'application : tu reçois alors une notification dans l'application, qui indique son nom et le groupe concerné. Une même personne ne peut te le demander qu'une fois tous les trois jours.

### Tes échanges

- **Messages** envoyés dans le chat de tes groupes
- **Réactions** aux messages

### Tes trophées

- **Trophées détenus** dans chacun de tes groupes
- **Historique des trophées** obtenus, y compris dans des groupes supprimés depuis

### Tes notifications

Si tu acceptes les notifications, Braiz enregistre un **identifiant technique de ton téléphone** (un jeton de notification), qui permet de te prévenir quand un nouveau message arrive dans le chat d'un de tes groupes.

Une notification contient le **nom du groupe**, le **nom de l'auteur** et un **extrait du message**. Pour arriver jusqu'à ton téléphone, elle passe par le service de notifications d'**Expo**, puis par celui d'**Apple** sur iPhone ou de **Google** sur Android.

Sur Android, le service de Google crée son propre jeton, avec un identifiant d'installation Firebase, une fois les notifications autorisées. Une version de l'application téléchargée jusqu'au 8 décembre 2026 les crée dès le premier lancement, même sans autorisation ; mettre l'application à jour n'efface pas ceux qui existent déjà. Braiz n'enregistre son jeton de notification que si elles sont autorisées ; jusqu'à Android 12, elles le sont par défaut.

Le jeton est supprimé de nos serveurs quand tu te déconnectes de l'application sur ce téléphone, ou quand tu supprimes ton compte. Il peut arriver que le jeton reste lié à ton compte après la déconnexion, par exemple si tu avais coupé les notifications dans les réglages du téléphone, ou si la déconnexion se fait sans réseau : ce téléphone peut alors encore recevoir les notifications du chat de tes groupes. Le jeton est dans tous les cas supprimé quand tu supprimes ton compte. Tu peux aussi désactiver les notifications à tout moment dans les réglages de ton téléphone.

### Données techniques

L'application Braiz n'embarque **aucun outil de mesure d'audience, de traçage ou de rapport d'erreurs**. Pendant la phase de test, Apple met à disposition de l'éditeur les rapports de plantage collectés par TestFlight ; cette collecte est celle d'Apple, pas celle de l'application.

Braiz n'utilise **aucun outil de publicité, de traçage publicitaire ou de profilage commercial**.

L'application garde sur ton téléphone ce qu'il lui faut pour fonctionner : ta session, une invitation ouverte avant ta connexion (24 heures au plus), les réglages de devise décrits plus haut, et ta réponse à certains messages (scan, notifications, rappel d'IBAN).

### Le site getbraiz.com

Le site utilise **Vercel Web Analytics** pour compter ses visites. Cet outil ne dépose **aucun cookie** et n'enregistre rien sur ton appareil.

Sont mesurés : la page visitée, le site d'où tu viens, ta localisation approximative (pays, région, ville), le type d'appareil, le système et le navigateur.

Les visites d'une même journée sont distinguées par une empreinte calculée à partir de la requête, et non par un cookie ; elle est effacée au bout de 24 heures. Les statistiques sont agrégées et ne permettent pas à Braiz de t'identifier. La page d'invitation et les pages légales, dont celle-ci, ne sont pas mesurées.

**Tu peux refuser cette mesure**, sans donner de raison, avec le bouton ci-dessous. Ton refus est gardé dans ce navigateur, sur cet appareil : c'est la seule chose que le site y enregistre. Il est à refaire si tu changes de navigateur, ou si ses données sont effacées, par toi ou par le navigateur lui-même : Safari peut le faire après sept jours sans visite.

<p data-mesure><button type="button" data-mesure-bouton hidden>Refuser la mesure d'audience</button> <span data-mesure-etat role="status">Ce bouton a besoin de JavaScript. Sans JavaScript, tes visites ne sont pas mesurées.</span></p>

Quand tu ouvres un lien d'invitation, la page demande à Supabase le nom du groupe. Le fichier d'installation pour Android est téléchargé depuis **GitHub**. Comme pour toute visite d'un site, ces services reçoivent alors ton adresse IP.

---

## 3. Pourquoi ces données sont collectées

| Finalité | Données concernées | Base légale |
|---|---|---|
| Créer et gérer ton compte | E-mail, nom, photo | Exécution du contrat |
| Te permettre de te connecter | E-mail, code à usage unique | Exécution du contrat |
| Calculer les soldes et les remboursements | Dépenses, répartitions, règlements | Exécution du contrat |
| Permettre aux membres qui te doivent de l'argent de te rembourser par virement depuis leur banque (l'argent ne passe jamais par Braiz) | IBAN, nom du titulaire | Exécution du contrat |
| Faire fonctionner le chat de groupe | Messages, réactions | Exécution du contrat |
| Attribuer les trophées | Dépenses, règlements, messages | Exécution du contrat |
| Lire un ticket que tu scannes | Photo du ticket et ce qui en est lu : enseigne, date, devise et total | Exécution du contrat |
| Limiter le nombre de scans | Compteur des scans | Intérêt légitime : maîtriser le coût du service et éviter les abus |
| T'envoyer des notifications | Jeton de notification, nom du groupe, nom de l'auteur et extrait du message | Exécution du contrat |
| Corriger les bugs et sécuriser le service | Journaux d'erreurs | Intérêt légitime : un service fiable et sûr |
| Mesurer la fréquentation du site et l'usage de la page d'installation | Statistiques de visite | Intérêt légitime : savoir si le site est utile et l'améliorer |
| Restaurer le service en cas d'incident | Sauvegardes de la base et des fichiers | Intérêt légitime : ne pas perdre les données des utilisateurs |
| Traiter les signalements de contenu | Nom et e-mail de l'auteur du signalement, contenu signalé, décision | Obligation légale (règlement européen sur les services numériques) ; intérêt légitime pour un contenu seulement contraire à nos règles : protéger les utilisateurs |
| Répondre à tes messages et à tes demandes | Adresse e-mail et contenu de tes messages | Obligation légale pour l'exercice de tes droits ; intérêt légitime pour le reste : te répondre |

**Ce qui est obligatoire et ce qui ne l'est pas.** Une adresse e-mail (réelle ou relais Apple) et un nom d'affichage sont nécessaires pour créer un compte : sans eux, tu ne peux pas utiliser Braiz. La photo de profil, l'IBAN et le nom de son titulaire, les justificatifs, le scan et les notifications sont facultatifs : sans eux, seule la fonction concernée manque.

**Aucune décision automatique n'a d'effet juridique sur toi.** Les trophées sont attribués automatiquement, par des règles de calcul, et n'ont d'autre effet que leur affichage dans Braiz.

---

## 4. Ce que voient les autres utilisateurs

C'est un point important dans une application de groupe.

**Les membres de tes groupes voient :** ton nom d'affichage, ta photo de profil, les dépenses que tu as payées, les parts qui te sont attribuées, tes remboursements, ton solde, tes messages dans le chat du groupe, et les trophées que tu détiens dans ce groupe, avec le nombre de fois où tu les as décrochés dans ce groupe (jamais le total cumulé), **ainsi que ton IBAN et le nom de son titulaire, si tu les as ajoutés**.

Ton IBAN est visible par **tous les membres des groupes que tu partages**, pas seulement par ceux qui te doivent de l'argent : qui doit quoi à qui change à chaque nouvelle dépense, et la personne qui te rembourse doit toujours pouvoir le trouver. Les personnes avec qui tu ne partages aucun groupe ne le voient jamais.

**Personne ne voit :** ton adresse e-mail, tes autres groupes, tes dépenses dans d'autres groupes, ni le total cumulé de tes trophées.

Certaines actions publient un message automatique dans le chat du groupe concerné : un trophée qui change de main, une dépense supprimée, un membre retiré du groupe par son créateur. Ce message mentionne le nom des personnes concernées.

---

## 5. Qui d'autre a accès à tes données

Braiz s'appuie sur des prestataires techniques, appelés sous-traitants. Ils traitent les données pour le compte de Braiz et uniquement selon ses instructions.

| Prestataire | Rôle | Données concernées |
|---|---|---|
| **Supabase** (Supabase Pte. Ltd.) | Hébergement de la base de données, stockage des fichiers, authentification | Toutes les données de l'application |
| **Resend**   | Envoi des e-mails de connexion (codes de connexion, confirmation d'un changement d'adresse) | Adresse e-mail |
| **Apple**    | Connexion avec Apple, distribution de l'application, rapports de plantage, notifications sur iPhone (Apple Push Notification service) | Identifiant de compte, adresse e-mail (réelle ou relais), nom à la première connexion, jeton et contenu des notifications, données techniques |
| **Expo**     | Compilation de l'application, mises à jour, acheminement des notifications | Jeton et contenu des notifications, identifiants d'installation, données techniques |
| **Google**   | Notifications sur Android (Firebase Cloud Messaging), messagerie de l'adresse contact@getbraiz.com | Jeton et contenu des notifications, identifiant d'installation Firebase, version de l'application, données techniques ; messages que tu nous envoies |
| **Vercel** | Hébergement du site getbraiz.com et mesure de sa fréquentation ; hébergement du logo affiché dans l'e-mail du code de connexion | Données techniques de visite (pages vues, localisation approximative, type d'appareil) ; adresse IP et données techniques quand ta messagerie affiche ce logo |
| **GitHub** | Téléchargement du fichier d'installation pour Android | Adresse IP et données techniques de téléchargement |
| **Anthropic** (Anthropic Ireland, Limited) | Lecture des tickets scannés | Photo du ticket et ce qui en est lu |

Resend, Apple, Expo, Google, Vercel et GitHub sont établis aux États-Unis. Resend envoie les e-mails depuis l'Irlande, mais conserve ses données aux États-Unis. Ces transferts sont encadrés par les clauses contractuelles types de la Commission européenne ou, pour les entreprises qui y ont adhéré, par le cadre de protection des données entre l'Union européenne et les États-Unis (Data Privacy Framework).

Supabase Pte. Ltd. est établie à **Singapour**, un pays que la Commission européenne n'a pas reconnu comme assurant une protection équivalente. La base et les fichiers sont hébergés à Londres (point 6), mais Supabase et ses propres sous-traitants, dont certains sont aux États-Unis, peuvent traiter ailleurs certaines données nécessaires au fonctionnement, à la sécurité et à l'assistance, comme des journaux techniques. L'accord de traitement des données de Supabase intègre les clauses contractuelles types de la Commission européenne. Il est public, sur https://supabase.com/legal/customer-resources/data-processing-addendum.

Pour recevoir une copie des garanties qui encadrent ces transferts, écris à **contact@getbraiz.com**.

Pour le scan, le sous-traitant est Anthropic Ireland, Limited, établie en Irlande. La lecture des tickets se fait aux États-Unis, et Anthropic n'utilise pas ces photos pour entraîner ses modèles. L'accord de traitement des données d'Anthropic intègre les clauses contractuelles types de la Commission européenne. Il est public, sur https://www.anthropic.com/legal/data-processing-addendum.

Tes données ne sont **ni vendues, ni louées, ni transmises à des tiers à des fins commerciales**.

Elles peuvent être communiquées à une autorité si la loi l'exige.

---

## 6. Où sont hébergées tes données

Les données sont hébergées par Supabase, dans la région **eu-west-2 (West Europe, Londres)**, au Royaume-Uni.

Le Royaume-Uni ne fait plus partie de l'Union européenne, mais la Commission européenne a reconnu que sa législation assure un niveau de protection des données substantiellement équivalent à celui garanti dans l'Union. Cette décision d'adéquation, renouvelée le 19 décembre 2025, permet le transfert de données personnelles depuis l'Union européenne vers le Royaume-Uni sans formalité supplémentaire.

---

## 7. Combien de temps les données sont conservées

**Tant que ton compte existe**, tes données sont conservées pour faire fonctionner le service.

**Quand tu supprimes ton compte**, tes informations personnelles - nom, e-mail, photo - sont effacées ou anonymisées.

**Tes coordonnées bancaires** sont conservées tant que tu ne les retires pas. Tu peux les supprimer à tout moment depuis l'application, sans supprimer ton compte, et elles sont effacées quand tu supprimes ton compte.

Il y a une exception qu'il faut expliquer honnêtement : **les dépenses et les remboursements que tu as saisis dans un groupe ne sont pas supprimés avec ton compte**, ni les notes et les justificatifs joints aux dépenses. Ils font partie du calcul des soldes des autres membres. Les effacer fausserait les comptes de personnes qui n'ont rien demandé. Ces lignes sont donc conservées, mais elles ne sont plus rattachées à ton identité : ton nom est remplacé par une mention générique. Si une note ou un justificatif contient des informations personnelles, retire-le avant de supprimer ton compte, ou écris-nous.

**Les messages du chat** que tu as envoyés restent visibles par les membres du groupe, dissociés de ton identité. Dans les messages automatiques déjà publiés (trophée, dépense supprimée, membre retiré), ton nom est remplacé par « Utilisateur supprimé » ou « Quelqu'un ». Il peut en rester un dans de rares cas, par exemple un nom que tu ne portais plus, ou un groupe quitté sans y avoir rien laissé quand quelqu'un d'autre porte le même nom que toi. Pour le faire retirer, écris à contact@getbraiz.com. Ton nom reste aussi là où un membre l'a écrit lui-même : message, titre de dépense ou note.

**La photo d'un ticket scanné** n'est pas conservée par Braiz. Anthropic la supprime, avec ce qui en a été lu, **sous trente jours**, sauf si elle doit les garder plus longtemps pour faire respecter ses règles d'utilisation ou pour obéir à la loi. Supprimer ton compte ne rappelle ni une photo déjà envoyée, ni ce qu'Anthropic en a lu : ils suivent ce même délai.

**Le compteur des scans** est gardé trente jours, puis supprimé. Si tu supprimes ton compte avant, les lignes qui te concernent ne sont plus rattachées à ton identité.

**Le jeton de notification** est supprimé des serveurs de Braiz quand tu te déconnectes de l'application sur ton téléphone, sauf dans les cas décrits plus haut (« Tes notifications »), et dans tous les cas quand tu supprimes ton compte. Sur Android, d'après sa documentation, Google supprime actuellement le jeton et l'identifiant d'installation après 270 jours d'inactivité.

**Les e-mails de connexion** (codes, confirmations) sont conservés trente jours par notre prestataire d'envoi, puis supprimés.

**Des sauvegardes** de la base de données et des fichiers (photos de profil et justificatifs) sont réalisées chaque jour, pour pouvoir restaurer le service en cas d'incident. Elles sont stockées sur un support chiffré, conservées trente jours, puis supprimées automatiquement. En fonctionnement normal, une donnée effacée de l'application disparaît donc des sauvegardes dans les trente jours. Seule exception : si les sauvegardes s'interrompent, les plus anciennes ne sont supprimées qu'une fois trois sauvegardes récentes refaites, pour ne jamais se retrouver sans copie.

**Les journaux techniques** que Braiz peut consulter sont conservés au maximum trente jours. D'après son accord de traitement des données, Supabase peut garder certains journaux système plus longtemps, jusqu'à 365 jours après la suppression du projet ou de notre compte chez eux.

**Tes messages à contact@getbraiz.com et les signalements de contenu**, avec la décision prise, sont conservés trois ans après le dernier échange, puis supprimés.

**Les statistiques de fréquentation du site** sont consultables pendant 1 mois ; Vercel peut les conserver plus longtemps, sous forme agrégée.

---

## 8. Tes droits

Le règlement général sur la protection des données te donne les droits suivants :

- **Accéder à tes données** - l'application propose, depuis ton profil, un export de ton profil, de tes groupes, de tes dépenses, de tes remboursements, de tes coordonnées bancaires et de tes appareils de notification. Le reste (notamment messages et réactions du chat, trophées, notifications reçues dans l'application, notes et photos de justificatifs des dépenses, compteur des scans) t'est envoyé sur simple demande à **contact@getbraiz.com**
- **Les corriger** - tu peux modifier ton nom et ta photo à tout moment, **ainsi que ton IBAN et le nom de son titulaire**
- **Les faire effacer** - la suppression de compte est disponible depuis l'application, sous réserve de l'exception expliquée au point 7. **Tes coordonnées bancaires peuvent aussi être supprimées seules, depuis l'application.**
- **Les récupérer dans un format lisible** - c'est l'objet de l'export, et de l'envoi sur demande pour le reste
- **Demander la limitation d'un traitement**
- **Décider de ce que deviennent tes données après ta mort** - tu peux nous envoyer des directives sur leur conservation, leur effacement ou leur communication à une personne de ton choix, et les modifier à tout moment. Sans directive de ta part, ton compte reste en l'état ; tes héritiers peuvent nous demander de le fermer

**Ton droit d'opposition.** Tu peux t'opposer à tout moment, pour des raisons tenant à ta situation particulière, aux traitements fondés sur l'intérêt légitime (voir le point 3). Pour la mesure d'audience du site, un bouton suffit, sans raison à donner (voir le point 2, [Le site getbraiz.com](#le-site-getbraizcom)).

Pour exercer ces droits : **contact@getbraiz.com**. Une réponse te sera apportée dans un délai d'un mois.

Si tu estimes que tes droits ne sont pas respectés, tu peux saisir la **CNIL** - Commission nationale de l'informatique et des libertés, 3 place de Fontenoy, 75007 Paris, ou [www.cnil.fr](https://www.cnil.fr).

---

## 9. Sécurité

L'accès aux données est contrôlé au niveau de la base : chaque utilisateur ne peut lire que les données des groupes dont il est membre. Les échanges entre l'application et le serveur sont chiffrés.

Aucun système n'est parfaitement sûr. **Braiz est en phase de test** : malgré le soin apporté, un incident technique reste possible et pourrait entraîner une perte de données. Ne saisis pas d'informations dont la perte te poserait un vrai problème.

---

## 10. Mineurs

Braiz est destinée aux personnes de **18 ans et plus**. L'application manipule des informations financières et n'est pas conçue pour des mineurs. Aucun compte ne doit être créé par une personne de moins de 18 ans.

---

## 11. Modifications de cette politique

Cette politique peut évoluer, notamment quand de nouvelles fonctionnalités arrivent. En cas de changement significatif, les utilisateurs seront informés dans l'application ou par e-mail.

La date de dernière mise à jour figure en haut de ce document.

---

## 12. Nous contacter

Pour toute question sur ce document ou sur le traitement de tes données :

**contact@getbraiz.com**
