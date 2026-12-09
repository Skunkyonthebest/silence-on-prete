// # rayonnage · g rayonnage abîmé (les fantômes passent) · h crypte des fantômes · o bureau du conservateur
// S départ · K le conservateur · C son bureau · c malles · r trou de rat · L ampoule
export const MAP3 = [
  '########################################',
  '#r.......#....................#.......r#',
  '#.###.##.g.######.####.######.g.##.###.#',
  '#.###.##...######.####.######...##.###.#',
  '#....L.............L..............L....#',
  '#.###.#.####.###.######.###.####.#.###.#',
  '#.....g....#...#........#...#....g.....#',
  '#####.####.###.#.#gggg#.#.###.####.#####',
  '#####.#........g.#hhhh#.g..r.....#.#####',
  '#####.#.######.#.#hhhh#.#.######.#.#####',
  '#.......#.L..#...######...#..L.#.......#',
  '#.#####.#.##.###........###.##.#.#####.#',
  '#.....#...##...#r######.#...##...#.....#',
  '#####o###.##.#.#........#.#.##.###.#.###',
  '#ooKooc##....g...##..##...g........#L..#',
  '#oCCCoo#####.#.#.##..##.#.#.####.#####.#',
  '#oooooo##....#L#........#L#....#.......#',
  '#coSooo##.####.#.##..##.#.####.#.#####.#',
  '#coooooo....r.......L.................r#',
  '########################################'
];
export const Q_COLS = 40, Q_ROWS = 20;
export const DIRS = [[0, -1], [-1, 0], [0, 1], [1, 0]];
export const Q_TITLES = [
  'Essai sur la salade de Rixheim, de 1767 à 1869',
  'De l’usage du raifort dans les foires paroissiales du Sundgau',
  'Traité comparé du kougelhopf plat et du kougelhopf bombé (canton de Guebwiller)',
  'Recueil des délibérations du syndicat des choucroutiers de la vallée de Munster',
  'Mémoires d’un tonnelier de Riquewihr ayant vu deux fois la neige en mai',
  'Contribution à l’étude des bretzels mal noués dans le Haut-Rhin (1811-1834)'
];
// réglages de difficulté (version adoucie)
export const Q_LIVES = 5, Q_FRIGHT = 8, Q_STAMPS = 2, Q_FREEZE = 4;
export const Q_LANTERNS = [{ x: 2, y: 1 }, { x: 37, y: 1 }, { x: 1, y: 10 }, { x: 37, y: 16 }];
export const Q_CFG = [
  { ghosts: 2, rats: 1, chase: .3, gs: 2.6, rs: 3.8 },
  { ghosts: 2, rats: 1, chase: .4, gs: 2.8, rs: 4.0 },
  { ghosts: 3, rats: 2, chase: .5, gs: 3.0, rs: 4.2 }
];
export const Q_LINES = {
  intro: [
    'Par les archives immémoriales… encore vous. Asseyez-vous, ça prendra un moment.',
    'Il me faut un ouvrage. Précis. Improbable. Comme votre présence ici, d’ailleurs.',
    'Descendez au huitième sous-sol. Ne touchez à rien d’autre que ce que je vous demande.'
  ],
  caught: [
    'Encore attrapé. J’ai vu des stagiaires du dimanche plus habiles.',
    'J’ai invoqué des esprits plus coopératifs que vous, figurez-vous.',
    'Remplissez le formulaire 12-B en trois exemplaires. Et recommencez.'
  ],
  win: [
    'Tiens. Vous y êtes arrivé. Je suis presque… surpris.',
    'Bien. Ce n’était pas si compliqué. Pour moi, en tout cas.',
    'Tenez. Prenez ce parchemin — pardon, ce reçu. Gardez-le, on ne sait jamais avec l’administration des Enfers… ou celle du troisième étage.'
  ],
  pick: ['Ne le cornez pas, surtout.', 'Tenez-le par la reliure. Par la reliure !'],
  over: 'Je classe votre dossier sans suite. Ce savoir vous dépasse, jeune lecteur…'
};
export const GHOST_TINTS = ['#d6ecde', '#dcd4f0', '#efe2cc', '#cfe2f0'];
