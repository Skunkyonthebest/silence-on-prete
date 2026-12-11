/* ---------- Quêtes annexes & Super-pouvoirs ---------- */
export const SIDE_QUESTS = [
  {
    id: 'ufo', icon: '🛸', title: 'Rencontre du 3e Rayon', goal: 5, power: 'laser',
    powerName: '⚡ Rayons Laser (façon Superman)',
    clue: 'Cliquez ou touchez 5 soucoupes volantes ou petits extraterrestres lorsqu’ils apparaissent (fenêtres des niveaux, Tour de l’Europe, espace jeunesse…).',
    desc: 'Pouvoir ACTIF (bouton ⚡ Laser ou touche L · recharge 30 s) : tire deux rayons laser rouges depuis vos yeux ! Vaporise les usagers au guichet (N1), bannit fantômes et rats (N3), colorie 3 zones au laser (N4), balaie les champignons (N5) et révèle le Sceau aux rayons X (N6) !'
  },
  {
    id: 'animals', icon: '🐾', title: 'L’Ami des Animaux', goal: 10, sub: { cat: 5, raven: 5 }, power: 'cat',
    powerName: '🐾 L’Ami des Animaux',
    clue: 'Caressez 5 fois Pluton le chat noir (N1, N2, N4, N6) ET cliquez 5 fois sur le Corbeau (N1, N2) au fil de la partie.',
    desc: 'Les animaux viennent vous prêter main-forte régulièrement ! Le Corbeau range le chariot ou calme la file (N1), livre un livre aux enfants (N2), chasse un fantôme (N3) ou attaque un champignon (N5) ; Pluton rend les rats alliés (N3), colorie une zone (N4), flaire le Sceau d’Or (N6) et offre +15 % de score !'
  },
  {
    id: 'necro', icon: '📖', title: 'Malédiction du Necronomicon', goal: 5, power: 'necro',
    powerName: '📖 Malédiction Zombie',
    clue: 'Cliquez 5 fois sur le Necronomicon (N1), les fantômes qui apparaissent (N1, N2, N3) ou les grimoires lumineux cachés (N2, N5).',
    desc: 'Pouvoir ACTIF (bouton 📖 Necro ou touche N · recharge 30 s, déclenché dès le 5e clic !) : transforme tous les usagers à l’écran en zombies qui s’arrêtent net et tombent en poussière (N1, N3–N6) ! (+ passifs : chariot 2× plus rapide N1, double jet permanent N5).'
  },
  {
    id: 'cthulhu', icon: '🐙', title: 'L’Appel du Petit Cthulhu', goal: 5, power: 'cthulhu',
    powerName: '🐙 Call of Cthulhu',
    clue: 'Au Niveau 2, cliquez 5 fois sur l’affiche « Le Petit Cthulhu » au mur (ou sur le tentacule du chariot rouge).',
    desc: 'Pouvoir ACTIF au Niveau 2 (bouton 🐙 Cthulhu, touche C ou clic sur l’affiche · recharge 30 s) : l’affiche s’anime et ses tentacules enlèvent tous les enfants agités à l’écran (+120 pts chacun, comptés comme calmés) !'
  },
  {
    id: 'venom', icon: '😱', title: 'Le Cri Symbiote', goal: 5, power: 'venom',
    powerName: '😱 Shuut ! (façon Venom)',
    clue: 'Au Niveau 2, cliquez 5 fois sur la maison Usher ou sur la citrouille qui ricane.',
    desc: 'Pouvoir ACTIF au Niveau 2 (bouton 😱 Shuut !, touche S ou clic sur la bibliothécaire · recharge 30 s) : la bouche de la bibliothécaire devient énorme façon Venom et souffle tous les enfants agités hors de l’écran (+120 pts chacun) !'
  }
];
