export const M_DAY = 75, M_OPEN = 17 * 60, M_END = 18 * 60 + 30;
// Dialogue BD lent et lisible (5 bulles · 15 s chacune sur 75 s) : bibliothèques × fantastique × collectivités × Kafka
export const M_DEBATE = [
  { spk: 'Direction', sub: 'Commission mixte · Annexe 42 bis', title: 'Délibération 001.9', chart: 'bars',
    line: 'Annexe 42 bis : la cote Dewey du Necronomicon relève-t-elle du 133.4 ou de la voirie communale ?' },
  { spk: 'Collègue', sub: 'CGCT · Article L.2122', title: 'Arrêté occulte', chart: 'pie',
    line: 'L’article L.2122 du CGCT exige un arrêté municipal pour toute invocation en ZAC — même si Dracula a classé l’huissier en 843 !' },
  { spk: 'Boris', sub: 'Kafka · Incident HDMI', title: 'PROTOCOLE KLAMM', chart: 'hdmi', intense: true,
    line: 'Aïe ! L’arpenteur K. du Château de Kafka a figé le projecteur : « NO SIGNAL · PROTOCOLE KLAMM · HDMI 2 » !' },
  { spk: 'Pluton', sub: 'Desserte café · Observation', title: 'Avis félin', chart: 'necro',
    line: 'Miaou. (Traduction : 42 pages d’arrêtés intercommunaux, et zéro ligne budgétaire pour les croquettes au saumon.)' },
  { spk: 'Le conservateur', sub: 'Clôture · Sous-préfecture', title: 'Dragon assermenté', chart: 'kafka', intense: true,
    line: 'Validé par un dragon assermenté en sous-préfecture de R’lyeh : le devis de bougies en sang de chèvre est adopté !' }
];
export const M4_COLORS = [
  { id: 1, name: 'Noir', hex: '#2e2936' },
  { id: 2, name: 'Roux', hex: '#de7933' },
  { id: 3, name: 'Crème', hex: '#f5e1b8' },
  { id: 4, name: 'Rose', hex: '#ec829c' },
  { id: 5, name: 'Or', hex: '#e6b83e' },
  { id: 6, name: 'Bleu', hex: '#3d6fb6' }
];
export const M4_ZONES = [
  { id: 'cushion', name: 'Coussin', c: 6, nx: 37, ny: 128, d: 'M 18,127 Q 18,112 46,112 L 146,112 Q 170,112 170,127 Q 170,144 144,144 L 44,144 Q 18,144 18,127 Z' },
  { id: 'star', name: 'Étoile', c: 5, nx: 30, ny: 33, d: 'M 30,17 L 34.2,26.2 L 44.3,27.3 L 36.8,34.2 L 38.8,44.1 L 30,39.1 L 21.2,44.1 L 23.2,34.2 L 15.7,27.3 L 25.8,26.2 Z' },
  { id: 'yarn', name: 'Pelote de laine', c: 4, nx: 190, ny: 125, d: 'M 173,125 A 17,17 0 1,0 207,125 A 17,17 0 1,0 173,125 Z' },
  { id: 'tailBase', name: 'Base de la queue', c: 1, nx: 152, ny: 105, d: 'M 134,118 Q 160,116 168,94 L 155,89 Q 148,104 134,104 Z' },
  { id: 'tailTip', name: 'Bout de la queue', c: 3, nx: 165, ny: 73, d: 'M 155,89 Q 160,74 154,62 Q 158,52 168,56 Q 178,64 173,82 Q 170,90 168,94 Z' },
  { id: 'haunch', name: 'Flanc droit', c: 2, nx: 125, ny: 98, d: 'M 103,75 Q 138,76 141,102 Q 141,122 115,124 L 100,124 Z' },
  { id: 'body', name: 'Dos du chat', c: 1, nx: 63, ny: 98, d: 'M 58,76 L 106,76 L 114,124 L 58,124 Q 50,102 58,76 Z' },
  { id: 'chest', name: 'Plastron', c: 3, nx: 90, ny: 100, d: 'M 75,78 Q 90,76 105,78 Q 108,100 98,114 Q 90,117 82,114 Q 72,100 75,78 Z' },
  { id: 'pawL', name: 'Patte gauche', c: 3, nx: 76, ny: 121, d: 'M 65,122 Q 65,111 76,111 Q 87,111 87,122 Q 87,131 76,131 Q 65,131 65,122 Z' },
  { id: 'pawR', name: 'Patte droite', c: 3, nx: 104, ny: 121, d: 'M 93,122 Q 93,111 104,111 Q 115,111 115,122 Q 115,131 104,131 Q 93,131 93,122 Z' },
  { id: 'collar', name: 'Collier', c: 6, nx: 75, ny: 77, d: 'M 65,71 Q 90,81 115,71 L 113,79 Q 90,88 67,79 Z' },
  { id: 'bell', name: 'Grelot', c: 5, nx: 90, ny: 85, d: 'M 82,85 A 8,8 0 1,0 98,85 A 8,8 0 1,0 82,85 Z' },
  { id: 'earLOut', name: 'Oreille gauche', c: 1, nx: 51, ny: 17, d: 'M 52,46 L 44,8 L 82,26 Z' },
  { id: 'earROut', name: 'Oreille droite', c: 2, nx: 129, ny: 17, d: 'M 98,26 L 136,8 L 128,46 Z' },
  { id: 'earLIn', name: 'Intérieur oreille gauche', c: 4, nx: 61, ny: 32, d: 'M 56,41 L 54,21 L 73,31 Z' },
  { id: 'earRIn', name: 'Intérieur oreille droite', c: 4, nx: 119, ny: 32, d: 'M 107,31 L 126,21 L 124,41 Z' },
  { id: 'head', name: 'Tête', c: 2, nx: 62, ny: 41, d: 'M 50,50 Q 50,24 90,24 Q 130,24 130,50 Q 130,76 90,76 Q 50,76 50,50 Z' },
  { id: 'patch', name: 'Tache du front', c: 1, nx: 91, ny: 33, d: 'M 76,25 Q 92,23 106,26 Q 103,40 90,41 Q 78,40 76,25 Z' },
  { id: 'muzzle', name: 'Museau', c: 3, nx: 103, ny: 62, d: 'M 70,58 Q 72,51 90,51 Q 108,51 110,58 Q 110,73 90,74 Q 70,73 70,58 Z' },
  { id: 'nose', name: 'Truffe', c: 4, nx: 90, ny: 58, d: 'M 83,55 Q 90,53 97,55 Q 95,63 90,63 Q 85,63 83,55 Z' }
];
export const M4_WATCH = {
  firstDelay: [7.5, 10],
  gap: [9.5, 13.5],
  warnDur: 1.25,
  lookDur: 2.2,
  penSec: 4,
  safeBonus: 25,
  caughtLines: [
    'Vous prenez bien des notes, j’espère ? (−4 s)',
    'C’est un chat dans la marge du CGCT ?! (−4 s)',
    'On évitera le coloriage en comité de direction ! (−4 s)',
    'Votre crayon orange m’a l’air bien peu administratif… (−4 s)'
  ]
};
