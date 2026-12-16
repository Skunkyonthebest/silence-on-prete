/* ---------- Aura de Cool Attitude & Juke-box musical ---------- */
export const AURA_RANKS = [
  { name: 'Stagiaire discrète', desc: 'Les usagers vous testent encore. Enchaînez les étoiles ou les combos pour éveiller votre Aura de Cool Attitude et débloquer vos musiques !' },
  { name: 'Regard par-dessus les lunettes', desc: '🎧 Débloque « Take Back The Night » (#EBM #Gothic) · N1 : patience accrue · N2 : Chuuut ! repousse · N3 : rats hésitants · N4 : +15 % score.' },
  { name: 'Autorité silencieuse', desc: '🎧 Débloque « Take Back Night » pour le Niveau 2 (Dark Library) · N1 : crainte dans la file · N2 : Dark Library prête · N4 : +30 % score.' },
  { name: 'Légende de Cool Attitude', desc: '🎧 Débloque le morceau ultime Nv. 3 · N1 : zéro clochette · N2 : Dark Library · N4 : score ×1,45 !' }
];
export const AURA_TRACKS = [
  { lvl: 1, title: 'Take Back The Night', tags: '#EBM #Gothic', mp3: 'assets/audio/take-back-the-night.m4a', ytId: 'q4HCqs7JOoM', url: 'https://www.youtube.com/shorts/q4HCqs7JOoM', bpm: 124, bass: [55, 55, 65, 55, 73, 65, 55, 49], lead: [220, 0, 261, 247, 220, 0, 196, 220] },
  { lvl: 2, title: 'Take Back Night', tags: '#darkwave #gothmusic', mp3: 'assets/audio/take-back-night-l2.m4a', ytId: 'qHPMQ5k6tCQ', url: 'https://www.youtube.com/shorts/qHPMQ5k6tCQ', bpm: 116, bass: [65, 65, 58, 58, 52, 52, 62, 62], lead: [261, 311, 293, 261, 233, 261, 196, 233] },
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
  as_promotion: 'As de la Commission',
  bibliothecaire_mythique: 'Légende de Cool Attitude',
  legendaire: 'Digne du métier'
};
export const MEDAL_LIST = [
  { id: 'sans_faute', icon: '🌟', lvl: 'N1', name: 'Sans faute', hint: 'Réussir l’accueil (N1) sans aucune erreur ni réclamation.' },
  { id: 'reflexe_boris', icon: '🔧', lvl: 'N1', name: 'Allô Boris !', hint: 'Appeler Boris pour réparer une panne réseau au guichet (N1).' },
  { id: 'lecteur_necro', icon: '📖', lvl: 'N1', name: 'Club du Necronomicon', hint: 'Cliquer sur le Necronomicon à l’accueil (N1).' },
  { id: 'ami_betes', icon: '🐾', lvl: 'N1–N6', name: 'Ami des bêtes', hint: 'Caresser Pluton le chat noir 3 fois dans un niveau (ou finir L’Ami des Animaux).' },
  { id: 'chut_imperial', icon: '🤫', lvl: 'N2', name: 'Silence absolu', hint: 'Réussir l’espace jeunesse (N2) avec un combo ×6 ou sans perdre de calme.' },
  { id: 'maitre_sous_sol', icon: '🔦', lvl: 'N3', name: 'Maître du sous-sol', hint: 'Triompher du 8e sous-sol (N3) avec 3 ★ ou au moins 4 vies restantes.' },
  { id: 'as_reunion', icon: '🖍️', lvl: 'N4', name: 'Survivante de la réunion', hint: 'Terminer le coloriage du chat (N4) avec au plus 1 erreur ou 15 s d’avance.' },
  { id: 'sauveuse_archives', icon: '📚', lvl: 'N5', name: 'Gardienne des archives', hint: 'Préserver les 5 ouvrages patrimoniaux intacts face aux champignons (N5).' },
  { id: 'as_promotion', icon: '🎓', lvl: 'N6', name: 'As de la Commission', hint: 'Réussir l’oral de promotion (N6) sans la moindre erreur.' },
  { id: 'bibliothecaire_mythique', icon: '🌙', lvl: 'Secret', name: 'Légende de Cool Attitude', hint: 'Atteindre le niveau 3 d’Aura de Cool Attitude (ou cumuler 7 ★).', secret: true },
  { id: 'legendaire', icon: '👑', lvl: 'Secret', name: 'Digne du métier', hint: 'Décrocher au moins 1 ★ dans chacun des 6 niveaux de la campagne.', secret: true }
];
