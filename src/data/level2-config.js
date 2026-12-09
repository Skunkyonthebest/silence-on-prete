export const K_LANES = [120, 136, 152];
export const K_DAY = 150, K_OPEN = 14 * 60;                 // 1 seconde = 1 minute, de 14 h à 16 h 30
export const K_GRAB_X = 268, K_LIB = { x: 284, y: 138 }, K_MAX = 6, K_CALM = 6;
// réglages de difficulté (version adoucie)
export const K_FREEZE = 5, K_SHH_RECHARGE = 15, K_REGEN = 6, K_SPEED = .85;   // version adoucie
export const KID_HAIR = ['#2b1d16', '#5a3a22', '#8a5a2b', '#c98a3a', '#e3c16f', '#a33a2a', '#1e1e2a'];
export const BOOKS = [
  { id: 'DINO', key: '1', label: 'Dinosaures', color: '#4f9a5a', ic: { c: '#2f6b3a', rows: ['....##.', '....###', '#..###.', '.#####.', '..#.#..'] } },
  { id: 'CONTE', key: '2', label: 'Contes de fées', color: '#c46b8a', ic: { c: '#c98a14', rows: ['#..#..#', '##.#.##', '#######', '#######', '.......'] } },
  { id: 'BD', key: '3', label: 'BD', color: '#e0b04a', ic: { c: '#c8443a', rows: ['#######', '#.....#', '#.#.#.#', '#######', '.##....'] } },
  { id: 'IMAGIER', key: '4', label: 'Imagiers', color: '#e27d3a', ic: { c: '#e0a020', rows: ['.##....', '##o....', '.##....', '#####..', '.####..'], map: { o: '#d9523f' } } },
  { id: 'FRISSON', key: '5', label: 'Frissons', color: '#5a3a7a', ic: { c: '#6a3a8a', rows: ['#.....#', '##.#.##', '#######', '.#####.', '..#.#..'] } }
];
// ce que lisent vraiment les enfants de l'espace jeunesse
export const K_READS = {
  DINO: ['Le Dino de R’lyeh', 'Le T. rex de Dunwich'],
  CONTE: ['La Belle au bois hanté', 'Le Masque de la Mort rouge'],
  BD: ['Les Aventures du Horla', 'Gordon Pym, tome 1'],
  IMAGIER: ['Mon imagier de R’lyeh', 'Compter les tentacules'],
  FRISSON: ['Le Chat noir', 'Mon premier Necronomicon', 'Petit Cthulhu fait dodo', 'Le Corbeau (pop-up)', 'Le Horla sous mon lit', 'La maison Usher']
};
export const K_TIPS = {
  START: 'Choisissez un livre (1 à 5), puis cliquez sur l’enfant qui le réclame dans sa bulle. Espace lance au plus proche.',
  BEBE: 'Un tout-petit à quatre pattes ! Il avance par à-coups et ne veut que des imagiers (4).',
  AGITE: 'Un agité ! Il change de couloir sans arrêt : visez bien.',
  COSTUME: 'Un enfant déguisé : il veut une histoire qui fait peur, un livre Frissons (5).',
  ALIEN: 'Un petit extraterrestre ! Il se téléporte d’un couloir à l’autre (il clignote juste avant). Regardez sa bulle : il veut un livre terrien.',
  FRATRIE: 'Une fratrie arrive : trois enfants, trois envies différentes.',
  WRONG: 'Regardez la bulle au-dessus de l’enfant : elle montre le livre qu’il veut.',
  GRAB: 'Aïe, un enfant vous agrippe ! Lancez-lui un livre, ou attendez qu’un parent vienne le chercher.',
  SHH: 'Chuuut ! est prêt (S) : tous les enfants se figent cinq secondes.',
  REGEN: 'Six enfants calmés : vous regagnez un cœur de calme !'
};
