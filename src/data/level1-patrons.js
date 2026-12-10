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
      { type: 'PRET', line: 'Bonsoir… Je voudrais emprunter Salem de Stephen King et Le Horla de Maupassant avant l’aube.' },
      { type: 'RETOUR', line: 'Je rapporte Les Livres de sang de Clive Barker… délicieusement saignant.' },
      { type: 'EXPIRE_PRET', line: 'Je prends Le Masque de la Mort Rouge d’Edgar Poe. Ma carte date de 1476, c’est bon ?', dateTxt: '1476' },
      { type: 'ORIENT', space: 'MUSIQUE', line: 'Où rangez-vous le DVD de Hellraiser de Clive Barker et vos vinyles gothiques ?' },
      { type: 'ORIENT', space: 'PATRIMOINE', line: 'Avez-vous une édition ancienne des Histoires extraordinaires d’Edgar Poe ?' }
    ]
  },
  WEREWOLF: {
    names: ['Fenrir L.', 'Loup-Garou d’Alsace', 'M. Lycan'], speed: 56, patience: 1.1,
    intro: 'Aouuuuh ! Un loup-garou débarque sous la pleine lune !',
    note: 'Remarque : rend parfois les livres avec des traces de crocs et des poils.',
    thanks: ['Aouuuuh ! Merci, super service !', 'Grrr… trop cool cette ambiance !'], angry: ['GRRR ! Trop d’attente, je file hurler ailleurs !'],
    reqs: [
      { type: 'PRET', line: 'Aouuuh ! J’emprunte Peur bleue de Stephen King et L’Arrache-cœur de Boris Vian !' },
      { type: 'RETOUR', line: 'Je rends Le Cauchemar d’Innsmouth de Lovecraft… désolé pour les traces de crocs.' },
      { type: 'ORIENT', space: 'BD', line: 'Vous avez des adaptations BD de Lovecraft ou de Stephen King ?' },
      { type: 'RENOUV', line: 'Grrr… j’ai mangé ma carte en lisant Simetierre, il faut la renouveler !' },
      { type: 'INSCR_PRET', line: 'Nouveau dans la meute ! Je m’inscris pour emprunter Cabal de Clive Barker !' }
    ]
  }
};
export const WEIRD_KINDS = ['PUNK', 'MUMMY', 'ZOMBIE', 'CREATURE', 'VAMPIRE', 'WEREWOLF'];
export const NIGHT_CREATURES = ['VAMPIRE', 'WEREWOLF', 'MUMMY', 'CREATURE', 'ZOMBIE'];

/* ---------- Demandes 100 % œuvres fantastiques & horreur (Dark Library) ---------- */
export const NIGHT_LINES = {
  PRET: [
    'Bonsoir… je voudrais emprunter Shining et Simetierre de Stephen King.',
    'Je prends Les Livres de sang de Clive Barker et le DVD de Hellraiser !',
    'Je peux emprunter La Chute de la maison Usher et Le Chat noir d’Edgar Poe ?',
    'Un prêt pour L’Appel de Cthulhu et Les Montagnes hallucinées de Lovecraft !',
    'Je voudrais emprunter Le Horla de Maupassant et L’Écume des jours de Boris Vian.',
    'Je prends Ça de Stephen King et L’Arrache-cœur de Boris Vian, merci !'
  ],
  RETOUR: [
    'Je rapporte Shining et Carrie de Stephen King… impossible de fermer l’œil !',
    'C’est pour un retour : le DVD de Hellraiser de Clive Barker m’a glacé le sang.',
    'Je vous rends Le Horla et La Main d’écorché de Maupassant avant minuit.',
    'J’ai fini L’Appel de Cthulhu et La Couleur tombée du ciel de Lovecraft !',
    'Je rapporte Le Cœur révélateur d’Edgar Poe et J’irai cracher sur vos tombes de Boris Vian.'
  ],
  RETOUR_PRET: [
    'Je rends Misery de Stephen King et j’emprunte Cabal de Clive Barker !',
    'Je rapporte Le Horla de Maupassant et je repars avec L’Écume des jours de Boris Vian.',
    'Un retour pour Les Montagnes hallucinées de Lovecraft, et j’emprunte Histoires extraordinaires de Poe !'
  ],
  INSCR: [
    'Bonsoir, je veux m’inscrire pour lire tout Stephen King et Clive Barker !',
    'On m’a dit que vous aviez l’intégrale d’Edgar Poe et de Lovecraft : je peux m’abonner ?',
    'Je voudrais une carte pour emprunter vos contes fantastiques de Maupassant et Boris Vian.'
  ],
  INSCR_PRET: [
    'Première visite : je voudrais m’inscrire et emprunter Le Chat noir d’Edgar Poe.',
    'Je n’ai pas encore de carte, mais il me faut absolument Christine de Stephen King !',
    'Je peux m’abonner pour emprunter L’Herbe rouge de Boris Vian et Le Horla ?'
  ],
  RENOUV: [
    'Ma carte a expiré… je voudrais la renouveler pour finir Ça de Stephen King !',
    'Je viens réabonner mon dossier : j’ai encore tout Clive Barker et Lovecraft à découvrir.',
    'Pouvez-vous renouveler ma carte ? Je veux relire Boris Vian et Edgar Allan Poe !'
  ],
  RESA: [
    'On m’a prévenu que ma réservation d’un roman de Stephen King ou Lovecraft m’attendait.',
    'J’ai reçu un SMS pour le film Hellraiser de Clive Barker mis de côté !',
    'Je viens chercher ma réservation fantastique dans les casiers.'
  ],
  RESA_RETOUR: [
    'Je rends Carrie de Stephen King et je viens chercher ma réservation !',
    'Un retour pour L’Arrache-cœur de Boris Vian, et j’ai une réservation qui m’attend.'
  ]
};
NIGHT_LINES.EXPIRE_PRET = NIGHT_LINES.PRET;

export const NIGHT_ASK = {
  JEUNESSE: [
    'Vous avez des contes fantastiques jeunesse pour initier ma fille à Edgar Poe ou Maupassant ?',
    'Où sont Les Yeux du dragon de Stephen King et vos albums de fantômes ?',
    'Je cherche des récits étranges accessibles aux jeunes lecteurs, comme du Boris Vian ou du Poe.'
  ],
  BD: [
    'Où sont les mangas adaptés de Lovecraft (Gou Tanabe) et les comics Hellraiser de Clive Barker ?',
    'Je cherche la BD adaptée de L’Écume des jours de Boris Vian ou du Horla de Maupassant !',
    'Avez-vous des romans graphiques adaptés de Stephen King ou d’Edgar Allan Poe ?'
  ],
  MUSIQUE: [
    'Où sont les DVD de Shining, Christine, Hellraiser et Candyman ?',
    'Vous avez les films adaptés d’Edgar Poe (La Chute de la maison Usher) et Re-Animator de Lovecraft ?',
    'Je cherche la BO de L’Écume des jours, les chansons de Boris Vian et des films d’horreur !'
  ],
  PRESSE: [
    'Vous avez le hors-série de Mad Movies sur Stephen King et Clive Barker ?',
    'Où sont les revues spécialisées avec un dossier sur Lovecraft et Edgar Allan Poe ?',
    'Avez-vous un numéro de L’Écran Fantastique sur le cinéma d’épouvante ?'
  ],
  PATRIMOINE: [
    'Peut-on consulter une édition ancienne des contes fantastiques de Maupassant ou d’Edgar Poe ?',
    'Où sont les éditions rares de Boris Vian et les vieux recueils de Lovecraft ?',
    'Avez-vous dans le fonds ancien les premières traductions de Poe par Baudelaire ?'
  ],
  NUMERIQUE: [
    'Vos postes donnent-ils accès à la VOD pour voir Shining, Hellraiser ou The Mist ?',
    'Je voudrais consulter en ligne les nouvelles de Maupassant, Poe et Lovecraft en ebook !',
    'Où utiliser un ordinateur pour faire des recherches sur l’œuvre de Boris Vian et Clive Barker ?'
  ]
};

export const NIGHT_TITLES = [
  'Shining — Stephen King', 'Ça — Stephen King', 'Simetierre — Stephen King', 'Carrie — Stephen King',
  'Hellraiser (DVD) — Clive Barker', 'Les Livres de sang — Clive Barker', 'Cabal — Clive Barker',
  'La Chute de la maison Usher — Edgar Poe', 'Le Cœur révélateur — Edgar Poe', 'Le Chat noir — Edgar Poe',
  'L’Appel de Cthulhu — H. P. Lovecraft', 'Les Montagnes hallucinées — H. P. Lovecraft', 'Re-Animator (DVD)',
  'Le Horla — Guy de Maupassant', 'La Main d’écorché — Guy de Maupassant',
  'L’Écume des jours — Boris Vian', 'L’Arrache-cœur — Boris Vian', 'J’irai cracher sur vos tombes — Boris Vian',
  'Le Necronomicon (exemplaire unique)'
];
