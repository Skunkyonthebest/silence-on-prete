export const LINES = {
  PRET: ['J’emprunte ces livres.', 'Je prends ceux-là !', 'Pour emprunter, merci !', 'Un prêt, s’il vous plaît.'],
  RETOUR: ['Je vous rends ça.', 'C’est pour un retour.', 'Je rapporte mes livres !', 'Un retour, merci !'],
  RETOUR_PRET: ['Je rends ça et j’emprunte ça.', 'Un retour et un prêt !', 'Retour ici, prêt là !'],
  INSCR: ['Je voudrais m’inscrire.', 'Je peux avoir une carte ?', 'C’est ici pour s’abonner ?'],
  INSCR_PRET: ['Je m’inscris pour emprunter ça.', 'Pas de carte, je veux emprunter ce livre.'],
  RENOUV: ['Ma carte expire, à renouveler ?', 'Je renouvelle mon abonnement.', 'Ma carte a expiré…'],
  RESA: ['J’ai une réservation.', 'SMS reçu pour ma réservation.', 'Je viens chercher ma résa.'],
  RESA_RETOUR: ['Je rends ça + ma réservation !', 'Un retour et ma réservation.']
};
LINES.EXPIRE_PRET = LINES.PRET;
export const ASK = {
  JEUNESSE: ['Des livres de dinosaures ?', 'Des albums tout-petits ?', 'Où est l’heure du conte ?', 'Des romans jeunesse ?'],
  BD: ['Où sont les mangas ?', 'Le dernier tome de cette BD ?', 'Vous avez des comics ?'],
  MUSIQUE: ['Où sont les DVD ?', 'Vous avez des vinyles ?', 'Des partitions de piano ?', 'Où sont les CD de jazz ?'],
  PRESSE: ['Le journal du jour ?', 'Un magazine de jardinage ?', 'Où est la presse locale ?'],
  PATRIMOINE: ['Un vieux plan de la ville ?', 'Cartes postales d’Alsace ?', 'Où faire sa généalogie ?', 'Des manuscrits anciens ?'],
  NUMERIQUE: ['Imprimer mon billet de train ?', 'Un ordinateur libre ?', 'Le code du wifi ?', 'Ateliers informatique ?']
};
export const TIPS = {
  PRET: 'Astuce : il veut emprunter → Prêt (touche 1).',
  RETOUR: 'Astuce : retour → Retour (touche 2).',
  ORIENT: 'Astuce : question → Orienter (touche 6), puis l’espace.',
  INSCR: 'Astuce : pas de carte → Inscription (touche 3).',
  INSCR_PRET: 'Nouveau lecteur : Inscription (3), puis Prêt (1).',
  EXPIRE_PRET: 'Vérifiez la validité de la carte dans le SIGB !',
  RENOUV: 'Astuce : carte expirée → Réabonnement (touche 4).',
  RESA: 'Astuce : livre en casier → Réservation (touche 5).',
  RETOUR_PRET: 'Deux actions : Retour (2) puis Prêt (1).',
  RESA_RETOUR: 'Deux actions : Retour (2) puis Réservation (5).'
};
export const REACT = ['Euh… ce n’est pas ça.', 'On s’est mal compris…', 'Hmm, non…', 'Vous êtes sûr ?'];
export const THANKS = ['Merci, bonne journée !', 'Parfait, merci !', 'Super, à bientôt !', 'Merci !'];
export const ANGRY = ['Je reviendrai… ou pas !', 'Trop long, j’abandonne.', 'J’écris au maire !'];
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
      { type: 'ORIENT', space: 'MUSIQUE', line: 'Des vinyles de punk ?' },
      { type: 'RETOUR', line: 'J’rends ça, il a vécu !' },
      { type: 'PRET', line: 'J’prends ces BD, vite !' },
      { type: 'EXPIRE_PRET', line: 'J’emprunte ça. Ma carte passe !' },
      { type: 'ORIENT', space: 'NUMERIQUE', line: 'Où imprimer mes affiches ?' }
    ]
  },
  MUMMY: {
    names: ['Nefer-Ânkh', 'Ramosé-Hotep', 'Ânkh-Isis'], speed: 20, patience: 2.2,
    intro: 'Une momie entre… très lentement.',
    note: 'Remarque : dernière visite sous le Nouvel Empire.',
    thanks: ['À dans mille ans !', 'Merci !'], angry: ['Malédiction sur ce guichet !'],
    books: ['#d9c48a', '#c9b070', '#e0d09a'],
    reqs: [
      { type: 'RETOUR', line: 'Je rends ce papyrus… en retard.' },
      { type: 'EXPIRE_PRET', line: 'J’emprunte ces livres d’égyptologie.', dateTxt: '1323 av. J.-C.' },
      { type: 'ORIENT', space: 'PATRIMOINE', line: 'Où sont vos manuscrits anciens ?' },
      { type: 'INSCR', line: 'Inscription : Vallée des Rois, tombe 7.' }
    ]
  },
  ZOMBIE: {
    names: ['M. Durand (feu)', 'Mme Klein (feue)', 'M. Roth (ex-vivant)'], speed: 18, patience: 2.2,
    intro: 'Un zombie traîne des pieds vers l’accueil.',
    note: 'Remarque : lecteur déclaré décédé. Il a l’air d’aller bien.',
    thanks: ['Grrr… merci…', 'Mmmh… gentil…'], angry: ['GRRRAAAAH !'],
    reqs: [
      { type: 'RETOUR', line: 'Grrr… rendre… livres…' },
      { type: 'PRET', line: 'Mmmh… emprunter… livres…' },
      { type: 'ORIENT', space: 'NUMERIQUE', line: 'Brrr… wiii… fiii…' },
      { type: 'ORIENT', space: 'JEUNESSE', line: 'Grrr… contes… petits zombies…' },
      { type: 'RENOUV', line: 'Aaargh… carte… morte…' }
    ]
  },
  CREATURE: {
    names: ['La créature'], sigbName: 'SANS NOM', speed: 32, patience: 1.4,
    intro: 'Orage ! La créature de Frankenstein entre.',
    note: 'Remarque : aucun nom connu. Arrivée d’Ingolstadt.',
    thanks: ['Merci pour votre sourire.', 'Ces livres seront mes amis.'], angry: ['Même ici, on me rejette…'],
    reqs: [
      { type: 'PRET', borrow: 3, line: 'J’emprunte Le Paradis perdu et Werther.' },
      { type: 'INSCR', line: 'Puis-je m’inscrire sans nom ?' },
      { type: 'ORIENT', space: 'PATRIMOINE', line: 'Avez-vous Cornelius Agrippa ?' },
      { type: 'RETOUR', line: 'Je rends ce livre sur la solitude.' },
      { type: 'INSCR_PRET', line: 'Je m’inscris pour ce traité électrique.' }
    ]
  },
  VAMPIRE: {
    names: ['Comte Vlad', 'Carmilla de S.', 'Baron Nosferatu'], speed: 44, patience: 1.35,
    intro: 'Nuit gothique ! Un vampire glisse jusqu’au guichet.',
    note: 'Remarque : ne se reflète pas dans l’écran du SIGB. Allergique à l’ail.',
    thanks: ['Délicieusement efficace… à minuit !', 'Merci, créature de bon goût.'], angry: ['Je vais boire… un autre catalogue !'],
    books: ['#8a1226', '#26142e', '#d6285a'],
    reqs: [
      { type: 'PRET', line: 'J’emprunte Salem et Le Horla avant l’aube.' },
      { type: 'RETOUR', line: 'Je rapporte Les Livres de sang… délicieux.' },
      { type: 'EXPIRE_PRET', line: 'Je prends Le Masque de la Mort Rouge. Ma carte de 1476 passe ?', dateTxt: '1476' },
      { type: 'ORIENT', space: 'MUSIQUE', line: 'Où est le DVD de Hellraiser ?' },
      { type: 'ORIENT', space: 'PATRIMOINE', line: 'Avez-vous une vieille édition des Histoires extraordinaires ?' }
    ]
  },
  WEREWOLF: {
    names: ['Fenrir L.', 'Loup-Garou d’Alsace', 'M. Lycan'], speed: 56, patience: 1.1,
    intro: 'Aouuuuh ! Un loup-garou débarque sous la pleine lune !',
    note: 'Remarque : rend parfois les livres avec des traces de crocs et des poils.',
    thanks: ['Aouuuuh ! Merci, super service !', 'Grrr… trop cool cette ambiance !'], angry: ['GRRR ! Trop d’attente, je file hurler ailleurs !'],
    reqs: [
      { type: 'PRET', line: 'Aouuuh ! J’emprunte Peur bleue et L’Arrache-cœur !' },
      { type: 'RETOUR', line: 'Je rends Le Cauchemar d’Innsmouth… désolé pour les crocs.' },
      { type: 'ORIENT', space: 'BD', line: 'Où sont les BD des Montagnes hallucinées ?' },
      { type: 'RENOUV', line: 'J’ai mangé ma carte en lisant Simetierre, à renouveler !' },
      { type: 'INSCR_PRET', line: 'Je m’inscris pour emprunter Cabal !' }
    ]
  }
};
export const WEIRD_KINDS = ['PUNK', 'MUMMY', 'ZOMBIE', 'CREATURE', 'VAMPIRE', 'WEREWOLF'];
export const NIGHT_CREATURES = ['VAMPIRE', 'WEREWOLF', 'MUMMY', 'CREATURE', 'ZOMBIE'];

/* ---------- Demandes 100 % œuvres fantastiques & horreur (Dark Library) ---------- */
export const NIGHT_LINES = {
  PRET: [
    'J’emprunte Shining et Simetierre.',
    'Je prends Les Livres de sang et Hellraiser !',
    'Un prêt : La Chute de la maison Usher et Le Chat noir.',
    'J’emprunte L’Appel de Cthulhu, merci !',
    'Je prends Le Horla et L’Écume des jours.',
    'J’emprunte Ça et L’Arrache-cœur !'
  ],
  RETOUR: [
    'Je rapporte Shining et Carrie…',
    'Retour : le DVD de Hellraiser !',
    'Je rends Le Horla et La Main d’écorché.',
    'Retour : L’Appel de Cthulhu !',
    'Je rends Le Cœur révélateur et J’irai cracher sur vos tombes.'
  ],
  RETOUR_PRET: [
    'Je rends Misery et j’emprunte Cabal !',
    'Je rends Le Horla, je prends L’Écume des jours.',
    'Retour Les Montagnes hallucinées, prêt Histoires extraordinaires !'
  ],
  INSCR: [
    'Je veux m’inscrire pour lire tout Stephen King !',
    'Je peux m’abonner pour vos romans fantastiques ?',
    'Une carte pour emprunter Le Horla et Shining ?'
  ],
  INSCR_PRET: [
    'Je m’inscris pour emprunter Le Chat noir.',
    'Pas de carte, mais il me faut Christine !',
    'Abonnement + prêt pour L’Herbe rouge !'
  ],
  RENOUV: [
    'Carte expirée… à renouveler pour finir Ça !',
    'Je réabonne mon dossier pour Les Livres de sang.',
    'Renouvellement de carte pour relire Boris Vian !'
  ],
  RESA: [
    'Je viens chercher ma réservation.',
    'J’ai réservé le DVD de Hellraiser !',
    'Une réservation m’attend dans les casiers.'
  ],
  RESA_RETOUR: [
    'Je rends Carrie et je prends ma réservation !',
    'Retour L’Arrache-cœur + ma réservation.'
  ]
};
NIGHT_LINES.EXPIRE_PRET = NIGHT_LINES.PRET;

export const NIGHT_ASK = {
  JEUNESSE: [
    'Vous avez Les Yeux du dragon pour ma fille ?',
    'Où sont les albums de fantômes jeunesse ?',
    'Des contes étranges pour enfants ?'
  ],
  BD: [
    'Où sont les mangas Lovecraft et comics Hellraiser ?',
    'Où est la BD de L’Écume des jours ou du Horla ?',
    'Des BD adaptées du Corbeau ?'
  ],
  MUSIQUE: [
    'Où sont les DVD de Shining, Christine et Hellraiser ?',
    'Vous avez les films Re-Animator et Candyman ?',
    'Où sont la BO de L’Écume des jours et Boris Vian ?'
  ],
  PRESSE: [
    'Vous avez le dernier Mad Movies ?',
    'Où sont vos revues fantastiques ?',
    'Avez-vous L’Écran Fantastique ?'
  ],
  PATRIMOINE: [
    'Une édition ancienne du Horla ?',
    'Où sont les vieilles éditions de L’Écume des jours ?',
    'Avez-vous Poe traduit par Baudelaire ?'
  ],
  NUMERIQUE: [
    'Peut-on voir Shining ou The Mist en VOD ?',
    'Où lire Le Horla et Cthulhu en ebook ?',
    'Un PC pour chercher des films fantastiques ?'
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
