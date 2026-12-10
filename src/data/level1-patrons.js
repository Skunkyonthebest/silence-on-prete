export const LINES = {
  PRET: ['Bonjour ! Je voudrais emprunter ces documents.', 'Je prends ceux-là, s’il vous plaît.', 'C’est pour emprunter, merci !', 'Je peux emprunter ces livres ?', 'Bonjour, un prêt s’il vous plaît.'],
  RETOUR: ['Bonjour, je vous rends ça.', 'C’est pour un retour.', 'Je rapporte mes livres, merci !', 'J’ai fini ces BD, je les rends.', 'Un retour, s’il vous plaît !'],
  RETOUR_PRET: ['Je rends ceux-là et j’emprunte ceux-ci.', 'Un retour et un prêt, s’il vous plaît.', 'Je vous rends ça, et je repars avec ça !'],
  INSCR: ['Bonjour, je voudrais m’inscrire.', 'Je viens d’emménager, je peux avoir une carte ?', 'Comment on fait pour s’abonner ?', 'C’est ici pour s’inscrire ?'],
  INSCR_PRET: ['C’est ma première fois ici, je voudrais emprunter ce livre.', 'Je n’ai pas encore de carte, mais j’aimerais emprunter ça.'],
  RENOUV: ['Ma carte arrive à échéance, je peux la renouveler ?', 'Je voudrais renouveler mon abonnement.', 'On m’a dit que ma carte avait expiré…'],
  RESA: ['On m’a prévenu qu’un livre m’attendait.', 'J’ai reçu un SMS pour une réservation.', 'Je viens chercher ma réservation.'],
  RESA_RETOUR: ['Je rends ça, et je viens chercher ma réservation.', 'Un retour, et j’ai une réservation qui m’attend !']
};
LINES.EXPIRE_PRET = LINES.PRET;
export const ASK = {
  JEUNESSE: ['Mon fils de 5 ans veut des histoires de dinosaures.', 'Vous avez des albums pour les tout-petits ?', 'Où se passe l’heure du conte ?', 'Je cherche des romans pour ma fille de 10 ans.'],
  BD: ['Où sont les mangas ?', 'Je cherche le dernier tome d’une série de BD.', 'Vous avez des romans graphiques ?', 'Les comics, c’est par où ?'],
  MUSIQUE: ['Je voudrais emprunter des DVD.', 'Vous avez des vinyles ?', 'Je cherche des partitions de piano.', 'Où sont les CD de jazz ?'],
  PRESSE: ['Vous avez le journal d’aujourd’hui ?', 'Je cherche un magazine de jardinage.', 'Où peut-on lire la presse locale ?', 'Vous êtes abonnés à des revues de cuisine ?'],
  PATRIMOINE: ['Je voudrais consulter un vieux plan de la ville.', 'Vous avez des cartes postales anciennes d’Alsace ?', 'Je fais ma généalogie, où chercher ?', 'On peut voir des manuscrits anciens ?'],
  NUMERIQUE: ['Je dois imprimer mon billet de train.', 'Je voudrais utiliser un ordinateur.', 'C’est quoi, le code du wifi ?', 'Vous proposez des ateliers d’initiation à l’informatique ?']
};
export const TIPS = {
  PRET: 'Astuce : il veut emprunter. Cliquez sur Prêt (touche 1).',
  RETOUR: 'Astuce : un retour, touche 2. Les documents partent sur le chariot.',
  ORIENT: 'Astuce : une question. Cliquez sur Orienter (touche 6), puis choisissez l’espace.',
  INSCR: 'Astuce : pas encore de carte ? Inscription (touche 3).',
  INSCR_PRET: 'Nouveau lecteur qui veut emprunter : inscrivez-le d’abord, puis faites le prêt.',
  EXPIRE_PRET: 'Nouveau cas : vérifiez bien la validité de la carte dans le SIGB !',
  RENOUV: 'Astuce : pour renouveler une carte, Réabonnement (touche 4).',
  RESA: 'Astuce : une réservation l’attend dans les casiers. Réservation (touche 5).',
  RETOUR_PRET: 'Deux demandes à la fois : faites le retour et le prêt.',
  RESA_RETOUR: 'Deux demandes : le retour, puis la réservation.'
};
export const REACT = ['Euh… ce n’est pas ce que j’ai demandé.', 'Pardon ? Je crois qu’on s’est mal compris.', 'Hmm, non, ce n’est pas ça…', 'Vous êtes sûr ?'];
export const THANKS = ['Merci, bonne journée !', 'Parfait, merci !', 'Super, à bientôt !', 'Merci beaucoup !', 'Génial, merci !'];
export const ANGRY = ['Bon, je reviendrai… ou pas !', 'C’est trop long, j’abandonne.', 'Je vais écrire au maire !', 'Tant pis, j’ai autre chose à faire.'];
export const NAMES = ['Muller', 'Schmitt', 'Meyer', 'Weber', 'Klein', 'Wagner', 'Fischer', 'Kieffer', 'Haas', 'Zimmermann', 'Martin', 'Bernard', 'Dubois', 'Petit', 'Nguyen', 'Benali', 'Diallo', 'Rossi', 'Da Silva', 'Yilmaz', 'Durand', 'Lefèvre', 'Koch', 'Hartmann', 'Roth', 'Gerber', 'Bauer', 'Moreau', 'Garcia', 'Kaya'];
export const TITLES = ['Germinal', 'Madame Bovary', 'Les Misérables', 'Candide', 'Bel-Ami', 'Notre-Dame de Paris', 'Le Comte de Monte-Cristo', 'Vingt mille lieues sous les mers', 'Cuisine alsacienne facile', 'Excel sans larmes', 'Atlas des oiseaux d’Alsace',
  'Histoires extraordinaires', 'Le Corbeau', 'Le Chat noir', 'La Chute de la maison Usher', 'L’Appel de Cthulhu', 'Les Montagnes hallucinées', 'Frankenstein ou le Prométhée moderne', 'Le Necronomicon (exemplaire unique)'];

/* ---------- Usagers insolites ---------- */
export const WEIRD = {
  PUNK: {
    names: ['Jojo la Crête', 'Kiki Clous', 'Rico Épingle'], speed: 62, patience: .8,
    intro: 'Un punk débarque à l’accueil !',
    note: 'Remarque : a collé des autocollants sur la borne de prêt.',
    thanks: ['Merci, t’es au top !', 'Nickel, merci !'], angry: ['Pfff, trop long, je me casse !'],
    reqs: [
      { type: 'ORIENT', space: 'MUSIQUE', line: 'Salut ! Vous avez des vinyles de punk, ou que du jazz ?' },
      { type: 'RETOUR', line: 'J’rends ça. Il est un peu corné, mais il a vécu, hein !' },
      { type: 'PRET', line: 'J’prends ces BD. Et vite, j’ai un concert ce soir !' },
      { type: 'EXPIRE_PRET', line: 'Allez, j’emprunte ça. Ma carte ? Ouais, elle marche, t’inquiète.' },
      { type: 'ORIENT', space: 'NUMERIQUE', line: 'Faut que j’imprime les affiches de mon groupe, c’est où ?' }
    ]
  },
  MUMMY: {
    names: ['Nefer-Ânkh', 'Ramosé-Hotep', 'Ânkh-Isis'], speed: 20, patience: 2.2,
    intro: 'Une momie entre… très lentement.',
    note: 'Remarque : dernière visite sous le Nouvel Empire.',
    thanks: ['Merci. Je repasserai dans mille ans.', 'Que les dieux vous bénissent.'], angry: ['Que la malédiction s’abatte sur ce guichet !'],
    books: ['#d9c48a', '#c9b070', '#e0d09a'],
    reqs: [
      { type: 'RETOUR', line: 'Je rapporte ce papyrus… avec quelques siècles de retard.' },
      { type: 'EXPIRE_PRET', line: 'Je voudrais emprunter ces livres d’égyptologie. Pour vérifier deux ou trois détails.', dateTxt: '1323 av. J.-C.' },
      { type: 'ORIENT', space: 'PATRIMOINE', line: 'Où sont vos manuscrits anciens ? J’en ai connu certains tout neufs.' },
      { type: 'INSCR', line: 'Je voudrais m’inscrire. Adresse : Vallée des Rois, tombe n° 7.' }
    ]
  },
  ZOMBIE: {
    names: ['M. Durand (feu)', 'Mme Klein (feue)', 'M. Roth (ex-vivant)'], speed: 18, patience: 2.2,
    intro: 'Un zombie traîne des pieds vers l’accueil.',
    note: 'Remarque : lecteur déclaré décédé. Il a l’air d’aller bien.',
    thanks: ['Grrr… merci…', 'Mmmh… gentil… humain…'], angry: ['GRRRAAAAH !'],
    reqs: [
      { type: 'RETOUR', line: 'Grrraaa… rendre… livres…' },
      { type: 'PRET', line: 'Mmmh… emprunter… cerv… euh… livres.' },
      { type: 'ORIENT', space: 'NUMERIQUE', line: 'Brrraaa… wiii… fiii…' },
      { type: 'ORIENT', space: 'JEUNESSE', line: 'Grrr… histoires… pour… petits… zombies…' },
      { type: 'RENOUV', line: 'Aaargh… carte… morte… comme… moi…' }
    ]
  },
  CREATURE: {
    names: ['La créature'], sigbName: 'SANS NOM', speed: 32, patience: 1.4,
    intro: 'Orage ! La créature de Frankenstein entre.',
    note: 'Remarque : aucun nom connu. Arrivée d’Ingolstadt.',
    thanks: ['Merci. Vous êtes la première personne à me sourire.', 'Merci. Ces livres seront mes amis.'], angry: ['Même ici, on me rejette…'],
    reqs: [
      { type: 'PRET', borrow: 3, line: 'Bonjour. J’aimerais emprunter Le Paradis perdu, les Vies de Plutarque et Les Souffrances du jeune Werther.' },
      { type: 'INSCR', line: 'Je n’ai pas de nom. Puis-je tout de même m’inscrire ?' },
      { type: 'ORIENT', space: 'PATRIMOINE', line: 'Possédez-vous les écrits de Cornelius Agrippa ? Mon créateur les lisait.' },
      { type: 'RETOUR', line: 'Je vous rends ce livre. Il m’a appris ce qu’est la solitude.' },
      { type: 'INSCR_PRET', line: 'Je n’ai ni nom ni carte, mais je voudrais emprunter ce traité sur l’électricité.' }
    ]
  },
  VAMPIRE: {
    names: ['Comte Vlad', 'Carmilla de S.', 'Baron Nosferatu'], speed: 44, patience: 1.35,
    intro: 'Nuit gothique ! Un vampire glisse jusqu’au guichet.',
    note: 'Remarque : ne se reflète pas dans l’écran du SIGB. Allergique à l’ail.',
    thanks: ['Délicieusement efficace… à minuit !', 'Merci, créature de bon goût.'], angry: ['Je vais boire… un autre catalogue !'],
    books: ['#8a1226', '#26142e', '#d6285a'],
    reqs: [
      { type: 'PRET', line: 'Bonsoir… Je voudrais emprunter ces romans gothiques avant l’aube.' },
      { type: 'RETOUR', line: 'Je rapporte Dracula… enfin, mon autobiographie.' },
      { type: 'EXPIRE_PRET', line: 'Emprunt de nuit, s’il vous plaît. Ma carte date de 1476, c’est encore bon ?', dateTxt: '1476' },
      { type: 'ORIENT', space: 'MUSIQUE', line: 'Où rangez-vous vos vinyles de darkwave et de rock gothique ?' },
      { type: 'ORIENT', space: 'PATRIMOINE', line: 'Avez-vous des grimoires conservés dans le noir absolu ?' }
    ]
  },
  WEREWOLF: {
    names: ['Fenrir L.', 'Loup-Garou d’Alsace', 'M. Lycan'], speed: 56, patience: 1.1,
    intro: 'Aouuuuh ! Un loup-garou débarque sous la pleine lune !',
    note: 'Remarque : rend parfois les livres avec des traces de crocs et des poils.',
    thanks: ['Aouuuuh ! Merci, super service !', 'Grrr… trop cool cette ambiance !'], angry: ['GRRR ! Trop d’attente, je file hurler ailleurs !'],
    reqs: [
      { type: 'PRET', line: 'Aouuuh ! J’emprunte ça vite fait avant la fin de la pleine lune !' },
      { type: 'RETOUR', line: 'Je rends ce polar… désolé pour les quelques coups de griffes.' },
      { type: 'ORIENT', space: 'BD', line: 'Vous avez des BD de loups-garous ou de rock gothique ?' },
      { type: 'RENOUV', line: 'Grrr… j’ai mangé mon ancienne carte de bibliothèque, faut la renouveler !' },
      { type: 'INSCR_PRET', line: 'Nouveau dans la meute ! Je peux m’inscrire et prendre ce livre ?' }
    ]
  }
};
export const WEIRD_KINDS = ['PUNK', 'MUMMY', 'ZOMBIE', 'CREATURE', 'VAMPIRE', 'WEREWOLF'];
export const NIGHT_CREATURES = ['VAMPIRE', 'WEREWOLF', 'MUMMY', 'CREATURE', 'ZOMBIE'];

/* ---------- Demandes 100 % fantastique & horreur (Mode Nuit) ---------- */
export const NIGHT_LINES = {
  PRET: [
    'Bonsoir… je voudrais emprunter ces romans d’horreur et de maisons hantées.',
    'Je prends cette intégrale de Lovecraft et ces films d’épouvante, s’il vous plaît.',
    'C’est pour emprunter ces classiques gothiques et ce DVD de Nosferatu !',
    'Je peux emprunter ces romans de vampires et de dark fantasy ?',
    'Un prêt nocturne pour ces récits fantastiques, merci !'
  ],
  RETOUR: [
    'Je rapporte Dracula et Shining… je n’ai pas fermé l’œil de la semaine.',
    'C’est pour un retour : ces DVD de films d’horreur étaient terrifiants !',
    'Je rends mes romans fantastiques avant minuit !',
    'J’ai fini ces mangas d’épouvante, je vous les rends.',
    'Un retour de grimoires et de films fantastiques, s’il vous plaît !'
  ],
  RETOUR_PRET: [
    'Je rends Frankenstein et j’emprunte ces films de vampires !',
    'Un retour de romans gothiques, et je repars avec cette anthologie d’horreur.',
    'Je rapporte mes contes macabres et j’emprunte la suite de cette saga fantastique !'
  ],
  INSCR: [
    'Bonsoir, je voudrais m’inscrire pour accéder au rayon horreur et fantastique.',
    'On m’a dit que vous aviez un fonds incroyable de films d’épouvante : je peux m’abonner ?',
    'Je viens d’arriver en ville et je cherche une carte pour vos romans gothiques !'
  ],
  INSCR_PRET: [
    'C’est ma première nuit ici : je voudrais m’inscrire et emprunter ce recueil de Poe.',
    'Je n’ai pas encore de carte, mais il me faut absolument ce DVD de film fantastique !'
  ],
  RENOUV: [
    'Ma carte a expiré depuis la dernière pleine lune, je peux la renouveler ?',
    'Je voudrais réabonner mon dossier pour continuer mes emprunts d’horreur !',
    'On m’a dit que ma carte était morte… pouvez-vous la ressusciter ?'
  ],
  RESA: [
    'On m’a prévenu que ma réservation de roman gothique m’attendait.',
    'J’ai reçu un message pour un film d’épouvante mis de côté dans les casiers.',
    'Je viens chercher ma réservation fantastique !'
  ],
  RESA_RETOUR: [
    'Je rends ce coffret d’horreur et je viens chercher ma réservation fantastique !',
    'Un retour de roman de fantômes, et j’ai un grimoire réservé qui m’attend.'
  ]
};
NIGHT_LINES.EXPIRE_PRET = NIGHT_LINES.PRET;

export const NIGHT_ASK = {
  JEUNESSE: [
    'Vous avez des histoires de fantômes et des albums de monstres pour enfants ?',
    'Où sont les Chair de Poule et les contes de sorcières ?',
    'Je cherche des romans fantastiques jeunesse avec des vampires gentils !'
  ],
  BD: [
    'Où sont les mangas d’horreur de Junji Ito et les comics gothiques ?',
    'Je cherche des BD de dark fantasy et de loups-garous !',
    'Avez-vous des romans graphiques adaptés de Lovecraft ou d’Edgar Allan Poe ?'
  ],
  MUSIQUE: [
    'Où sont les DVD de films d’horreur classiques, Dracula et Nosferatu ?',
    'Vous avez les bandes originales de films fantastiques et des vinyles gothiques ?',
    'Je cherche des Blu-ray de cinéma d’épouvante des années 70-80 !'
  ],
  PRESSE: [
    'Vous avez le dernier numéro de Mad Movies ou de L’Écran Fantastique ?',
    'Où trouve-t-on vos revues sur le cinéma d’horreur et la littérature de l’étrange ?',
    'Avez-vous des magazines spécialisés en fantastique et légendes urbaines ?'
  ],
  PATRIMOINE: [
    'Peut-on consulter vos anciens grimoires et éditions gothiques du XIXe siècle ?',
    'Où sont les manuscrits rares sur les légendes de fantômes et d’alchimie ?',
    'Avez-vous des éditions anciennes de Mary Shelley et de Bram Stoker ?'
  ],
  NUMERIQUE: [
    'Vos postes donnent-ils accès à la VOD de films d’horreur et fantastiques ?',
    'Je voudrais consulter en ligne les archives des films muets d’épouvante !',
    'Où utiliser un ordinateur pour mes recherches sur les mythes vampiriques ?'
  ]
};

export const NIGHT_TITLES = [
  'Dracula', 'Carmilla', 'Frankenstein ou le Prométhée moderne', 'Le Horla',
  'L’Appel de Cthulhu', 'Les Montagnes hallucinées', 'La Chute de la maison Usher',
  'Nosferatu (DVD)', 'Suspiria (Blu-ray)', 'Shining', 'Entretien avec un vampire',
  'Le Château d’Otrante', 'La Maison des feuilles', 'L’Écran Fantastique (hors-série)',
  'Le Necronomicon (exemplaire unique)'
];
