/* =========================================================
   Réglages du niveau 1
   ========================================================= */
export const W = 320, H = 160, H1 = 192, Y1_OFF = 16, H4 = 200, W5 = 512, H5 = 312;
export const DESK_X = 190, LANE = 146, EXIT = 156, GAP = 18, MAXQ = 6;
export const DAY = 180;                     // durée réelle de la matinée (s)
export const OPEN = 9 * 60, CLOSE = 12 * 60 + 30;
export const CAP = 10, GOAL_N = 10, GOAL_SAT = 50;                 // version adoucie
export const CART_X = 288;
export const ACTIONS = [
  { id: 'PRET',   key: '1', label: 'Prêt',         sub: 'emprunter' },
  { id: 'RETOUR', key: '2', label: 'Retour',       sub: 'rendre' },
  { id: 'INSCR',  key: '3', label: 'Inscription',  sub: 'nouvelle carte' },
  { id: 'RENOUV', key: '4', label: 'Réabonnement', sub: 'renouveler la carte' },
  { id: 'RESA',   key: '5', label: 'Réservation',  sub: 'casiers' },
  { id: 'ORIENT', key: '6', label: 'Orienter…',    sub: 'vers un espace' },
];
export const SPACES = [
  { id: 'JEUNESSE',   key: '1', label: 'Jeunesse',         color: '#f2a93b' },
  { id: 'BD',         key: '2', label: 'BD & mangas',      color: '#d9523f' },
  { id: 'MUSIQUE',    key: '3', label: 'Musique & cinéma', color: '#8a5aa8' },
  { id: 'PRESSE',     key: '4', label: 'Presse',           color: '#5f8fd6' },
  { id: 'PATRIMOINE', key: '5', label: 'Patrimoine',       color: '#a0703c' },
  { id: 'NUMERIQUE',  key: '6', label: 'Espace numérique', color: '#4f9a5a' },
];
export const STEP_LABEL = { PRET: 'Prêt', RETOUR: 'Retour', INSCR: 'Inscription', RENOUV: 'Réabonnement', RESA: 'Réservation', ORIENT: 'Orientation' };
export const STEPS = {
  PRET: ['PRET'], EXPIRE_PRET: ['RENOUV', 'PRET'], RETOUR: ['RETOUR'], RETOUR_PRET: ['RETOUR', 'PRET'],
  INSCR: ['INSCR'], INSCR_PRET: ['INSCR', 'PRET'], RENOUV: ['RENOUV'], RESA: ['RESA'],
  RESA_RETOUR: ['RETOUR', 'RESA'], ORIENT: ['ORIENT']
};
export const PORTRAIT_X = 203, PORTRAIT_Y = 34;       // portrait de Poe
export const IDOL_X = 157, IDOL_Y = 84;               // idole sur le rebord de fenêtre
export const TOWER = { x: 170, sy: 33 };               // la tour de l'Europe, vue par la fenêtre (pied, haut du restaurant)
export const TOWER_LIT = [[-1, 3, 0], [2, 6, 0], [0, 9, 1], [-6, 12, 0], [5, 15, 0], [6, 4, 1], [-5, 7, 0], [1, 13, 1], [-2, 1, 0], [6, 10, 0], [-7, 16, 0]];   // [décalage, rangée, vert ?]
export const BUSY_LBL = { PRET: 'Prêt en cours…', RETOUR: 'Retour en cours…', INSCR: 'Création de la carte…', RENOUV: 'Renouvellement…', RESA: 'Je vais chercher la réservation…', ORIENT: 'J’explique le chemin…', BORIS: 'Appel à Boris…' };
export const NEEDS_SIGB = ['PRET', 'RETOUR', 'INSCR', 'RENOUV', 'RESA'];
// Boris, magicien du réseau : cheveux un peu roux, t-shirt à chat, éclairs au bout des doigts
export const BORIS = { skin: '#f0c8a0', hair: '#b8612f', hairStyle: 'short', shirt: '#d9dee6', shirtS: '#b3bcc8', pants: '#3a3f5a', shoes: '#2a1d14', legH: 6, tee: true, catShirt: true };
export const B_CALL = 1.4, B_WALK = 1.9, B_FIX = 4.7, B_GONE = 6.3, B_X = 270, B_Y = 156;
// ses incantations viennent tout droit de Lovecraft
export const SPELLS = [
  'Ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn !',
  'Yog-Sothoth est la porte, Yog-Sothoth est la clef !',
  'Iä ! Iä ! Cthulhu fhtagn !',
  'N’est pas mort ce qui à jamais dort…',
  '… et au fil d’étranges éons, même la mort peut mourir.',
  'Nyarlathotep, le Chaos rampant !',
  'Ygnaiih… thflthkh’ngha… Yog-Sothoth !'
];
export const NECRO = { x: 46, y: 84 };
