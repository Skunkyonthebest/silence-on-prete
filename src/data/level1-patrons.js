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
      { type: 'PRET', line: 'Bonsoir… Je voudrais emprunter Salem et Le Horla avant l’aube.' },
      { type: 'RETOUR', line: 'Je rapporte Les Livres de sang… délicieusement saignant.' },
      { type: 'EXPIRE_PRET', line: 'Je prends Le Masque de la Mort Rouge. Ma carte date de 1476, c’est encore bon ?', dateTxt: '1476' },
      { type: 'ORIENT', space: 'MUSIQUE', line: 'Où rangez-vous le DVD de Hellraiser et vos vinyles gothiques ?' },
      { type: 'ORIENT', space: 'PATRIMOINE', line: 'Avez-vous une édition ancienne des Histoires extraordinaires ?' }
    ]
  },
  WEREWOLF: {
    names: ['Fenrir L.', 'Loup-Garou d’Alsace', 'M. Lycan'], speed: 56, patience: 1.1,
    intro: 'Aouuuuh ! Un loup-garou débarque sous la pleine lune !',
    note: 'Remarque : rend parfois les livres avec des traces de crocs et des poils.',
    thanks: ['Aouuuuh ! Merci, super service !', 'Grrr… trop cool cette ambiance !'], angry: ['GRRR ! Trop d’attente, je file hurler ailleurs !'],
    reqs: [
      { type: 'PRET', line: 'Aouuuh ! J’emprunte Peur bleue et L’Arrache-cœur !' },
      { type: 'RETOUR', line: 'Je rends Le Cauchemar d’Innsmouth… désolé pour les traces de crocs.' },
      { type: 'ORIENT', space: 'BD', line: 'Vous avez les adaptations BD des Montagnes hallucinées ou de Hellraiser ?' },
      { type: 'RENOUV', line: 'Grrr… j’ai mangé ma carte en lisant Simetierre, il faut la renouveler !' },
      { type: 'INSCR_PRET', line: 'Nouveau dans la meute ! Je m’inscris pour emprunter Cabal !' }
    ]
  }
};
export const WEIRD_KINDS = ['PUNK', 'MUMMY', 'ZOMBIE', 'CREATURE', 'VAMPIRE', 'WEREWOLF'];
export const NIGHT_CREATURES = ['VAMPIRE', 'WEREWOLF', 'MUMMY', 'CREATURE', 'ZOMBIE'];

/* ---------- Demandes 100 % œuvres fantastiques & horreur (Dark Library) ---------- */
export const NIGHT_LINES = {
  PRET: [
    'Bonsoir… je voudrais emprunter Shining et Simetierre.',
    'Je prends Les Livres de sang et le DVD de Hellraiser !',
    'Je peux emprunter La Chute de la maison Usher et Le Chat noir ?',
    'Un prêt pour L’Appel de Cthulhu et Les Montagnes hallucinées, merci !',
    'Je voudrais emprunter Le Horla et L’Écume des jours.',
    'Je prends Ça et L’Arrache-cœur, s’il vous plaît !'
  ],
  RETOUR: [
    'Je rapporte Shining et Carrie… impossible de fermer l’œil de la nuit !',
    'C’est pour un retour : le DVD de Hellraiser m’a glacé le sang.',
    'Je vous rends Le Horla et La Main d’écorché avant minuit.',
    'J’ai fini L’Appel de Cthulhu et La Couleur tombée du ciel !',
    'Je rapporte Le Cœur révélateur et J’irai cracher sur vos tombes.'
  ],
  RETOUR_PRET: [
    'Je rends Misery et j’emprunte Cabal !',
    'Je rapporte Le Horla et je repars avec L’Écume des jours.',
    'Un retour pour Les Montagnes hallucinées, et j’emprunte Histoires extraordinaires !'
  ],
  INSCR: [
    'Bonsoir, je veux m’inscrire pour lire tout Stephen King et Clive Barker !',
    'On m’a dit que vous aviez plein de classiques fantastiques : je peux m’abonner ?',
    'Je voudrais une carte pour emprunter Le Horla, Shining et L’Écume des jours.'
  ],
  INSCR_PRET: [
    'Première visite : je voudrais m’inscrire et emprunter Le Chat noir.',
    'Je n’ai pas encore de carte, mais il me faut absolument Christine !',
    'Je peux m’abonner pour emprunter L’Herbe rouge et La Main d’écorché ?'
  ],
  RENOUV: [
    'Ma carte a expiré… je voudrais la renouveler pour finir Ça !',
    'Je viens réabonner mon dossier : j’ai encore Les Livres de sang à dévorer.',
    'Pouvez-vous renouveler ma carte ? Je veux relire Boris Vian et Edgar Poe !'
  ],
  RESA: [
    'On m’a prévenu que ma réservation m’attendait dans les casiers.',
    'J’ai reçu un SMS pour le DVD de Hellraiser mis de côté !',
    'Je viens chercher ma réservation fantastique.'
  ],
  RESA_RETOUR: [
    'Je rends Carrie et je viens chercher ma réservation !',
    'Un retour pour L’Arrache-cœur, et j’ai une réservation qui m’attend.'
  ]
};
NIGHT_LINES.EXPIRE_PRET = NIGHT_LINES.PRET;

export const NIGHT_ASK = {
  JEUNESSE: [
    'Vous avez des contes fantastiques jeunesse ou Les Yeux du dragon ?',
    'Où sont vos albums de fantômes et vos récits étranges pour enfants ?',
    'Je cherche un premier roman fantastique pour initier ma fille à l’étrange.'
  ],
  BD: [
    'Où sont les mangas adaptés de Lovecraft et les comics Hellraiser ?',
    'Je cherche la BD adaptée de L’Écume des jours ou du Horla !',
    'Avez-vous des romans graphiques adaptés du Corbeau ou de La Chute de la maison Usher ?'
  ],
  MUSIQUE: [
    'Où sont les DVD de Shining, Christine, Hellraiser et Candyman ?',
    'Vous avez les films La Chute de la maison Usher et Re-Animator ?',
    'Je cherche la BO de L’Écume des jours et vos disques de Boris Vian !'
  ],
  PRESSE: [
    'Vous avez le hors-série de Mad Movies sur le cinéma d’horreur ?',
    'Où sont les revues spécialisées en littérature fantastique ?',
    'Avez-vous le dernier numéro de L’Écran Fantastique ?'
  ],
  PATRIMOINE: [
    'Peut-on consulter une édition ancienne du Horla ou des Histoires extraordinaires ?',
    'Où sont vos éditions rares de L’Écume des jours et vos vieux grimoires ?',
    'Avez-vous dans le fonds ancien les premières traductions de Poe par Baudelaire ?'
  ],
  NUMERIQUE: [
    'Vos postes donnent-ils accès à la VOD pour voir Shining, Hellraiser ou The Mist ?',
    'Je voudrais lire en ligne Le Horla, Le Chat noir et L’Appel de Cthulhu en ebook !',
    'Où utiliser un ordinateur pour faire des recherches sur le cinéma fantastique ?'
  ]
};

export const NIGHT_TITLES = [
  'Shining', 'Ça', 'Simetierre', 'Carrie', 'Christine',
  'Hellraiser (DVD)', 'Les Livres de sang', 'Cabal', 'Candyman (DVD)',
  'La Chute de la maison Usher', 'Le Cœur révélateur', 'Le Chat noir',
  'L’Appel de Cthulhu', 'Les Montagnes hallucinées', 'Re-Animator (DVD)',
  'Le Horla', 'La Main d’écorché',
  'L’Écume des jours', 'L’Arrache-cœur', 'J’irai cracher sur vos tombes',
  'Le Necronomicon (exemplaire unique)'
];
