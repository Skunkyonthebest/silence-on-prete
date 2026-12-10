/* ---------- Aura de Cool Attitude & Juke-box musical ---------- */
export const AURA_RANKS = [
  { name: 'Stagiaire discrète', desc: 'Les usagers vous testent encore. Enchaînez les étoiles ou les combos pour éveiller votre Aura de Cool Attitude et débloquer vos musiques !' },
  { name: 'Regard par-dessus les lunettes', desc: '🎧 Débloque « Take Back The Night » (#EBM #Gothic) · N1 : patience accrue · N2 : Chuuut ! repousse · N3 : rats hésitants · N4 : +15 % score.' },
  { name: 'Autorité silencieuse', desc: '🎧 Débloque « Monster Tragedy » (#darkwave #gothmusic) · N1 : crainte dans la file · N2 : Chuuut ! renforcé · N3 : rats flaireurs · N4 : +30 % score.' },
  { name: 'Légende de Cool Attitude', desc: '🎧 Débloque le morceau ultime Nv. 3 · N1 : zéro clochette · N2 : onde maximale · N3 : rats rapporteurs et bouclier · N4 : score ×1,45 !' }
];
export const AURA_TRACKS = [
  { lvl: 1, title: 'Take Back The Night', tags: '#EBM #Gothic', mp3: 'assets/audio/take-back-the-night.m4a', ytId: 'q4HCqs7JOoM', url: 'https://www.youtube.com/shorts/q4HCqs7JOoM', bpm: 124, bass: [55, 55, 65, 55, 73, 65, 55, 49], lead: [220, 0, 261, 247, 220, 0, 196, 220] },
  { lvl: 2, title: 'Monster Tragedy', tags: '#darkwave #gothmusic', ytId: 'qHPMQ5k6tCQ', url: 'https://www.youtube.com/shorts/qHPMQ5k6tCQ', bpm: 116, bass: [65, 65, 58, 58, 52, 52, 62, 62], lead: [261, 311, 293, 261, 233, 261, 196, 233] },
  { lvl: 3, title: 'Cool Attitude (Ultime)', tags: '#darkwave #goth', ytId: 'hWDibaoJNiY', url: 'https://www.youtube.com/shorts/hWDibaoJNiY', bpm: 128, bass: [49, 49, 65, 55, 73, 73, 65, 58], lead: [293, 349, 329, 293, 261, 329, 392, 349] }
];
export const MEDAL_NAMES = {
  sans_faute: 'Sans faute',
  ami_betes: 'Ami des bêtes',
  maitre_sous_sol: 'Maître du sous-sol',
  reflexe_boris: 'Allô Boris !',
  lecteur_necro: 'Club du Necronomicon',
  chut_imperial: 'Silence absolu',
  as_reunion: 'Survivante de la réunion',
  sauveuse_archives: 'Gardienne des archives',
  as_promotion: 'Grand Maître du Bonneteau',
  bibliothecaire_mythique: 'Légende de Cool Attitude',
  legendaire: 'Digne du métier'
};
