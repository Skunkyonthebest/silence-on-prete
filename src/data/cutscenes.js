/* ---------- Données des 6 cinématiques de victoire ---------- */
export const CUTSCENE_W = 320;
export const CUTSCENE_H = 180;

export const CUTSCENES = {
  1: {
    cote: 'N1 · FIN',
    eyebrow: 'Cinématique · Fin de matinée',
    title: '12 h 30, le guichet ferme !',
    beats: [
      {
        speaker: 'Narrateur',
        sfx: 'bell',
        dur: 4.8,
        text: '12 h 30. Le dernier usager repart le sourire aux lèvres, le chariot est nickel et le SIGB ronronne enfin.'
      },
      {
        speaker: 'Boris · Magicien du réseau',
        sfx: 'bip',
        dur: 4.8,
        text: 'Zéro paquet perdu ! Je m’en vais savourer un espresso… enfin, si le routeur tient jusqu’à 14 h.'
      },
      {
        speaker: 'Pluton le chat noir',
        sfx: 'purr',
        dur: 4.6,
        text: 'Miaou~ ♪ (Pause café bien méritée avant la tornade du mercredi à l’espace jeunesse !)'
      }
    ]
  },
  2: {
    cote: 'N2 · FIN',
    eyebrow: 'Cinématique · 16 h 30',
    title: 'L’heure du conte commence',
    beats: [
      {
        speaker: 'Narrateur',
        sfx: 'ok',
        dur: 4.8,
        text: '16 h 30. Miraculeusement, toute la tornade du mercredi s’assoit en tailleur sur le tapis rayé.'
      },
      {
        speaker: 'La bibliothécaire',
        sfx: 'shush',
        dur: 5.0,
        text: '« Il était une fois, au fond des abysses, un tout petit Cthulhu qui avait très peur du noir… »'
      },
      {
        speaker: 'Narrateur',
        sfx: 'caw',
        dur: 4.8,
        text: 'Pas un bruit. Même le corbeau retient son souffle… Mais au loin, l’ascenseur du 8e sous-sol grince déjà.'
      }
    ]
  },
  3: {
    cote: 'N3 · FIN',
    eyebrow: 'Cinématique · 8e sous-sol',
    title: 'Les trois ouvrages classés !',
    beats: [
      {
        speaker: 'Le conservateur',
        sfx: 'pickup',
        dur: 4.8,
        text: 'Par la barbe de Melvil Dewey… Vous avez vraiment retrouvé les trois ouvrages improbables !'
      },
      {
        speaker: 'Le conservateur',
        sfx: 'poof',
        dur: 4.8,
        text: 'TAMPOOOON ! Classés, cotés, scellés. Les fantômes peuvent retourner bouquiner dans leur crypte.'
      },
      {
        speaker: 'La bibliothécaire',
        sfx: 'bell',
        dur: 4.8,
        text: 'Ouf ! Je remonte vite à la surface… Oh non, il est 16 h 55 : la réunion d’équipe commence !'
      }
    ]
  },
  4: {
    cote: 'N4 · FIN',
    eyebrow: 'Cinématique · 18 h 30',
    title: 'Chef-d’œuvre clandestin !',
    beats: [
      {
        speaker: 'Direction',
        sfx: 'click',
        dur: 4.8,
        text: 'Merci à toutes et tous pour ce débat passionnant sur l’alinéa 42 du CGCT. La séance est levée !'
      },
      {
        speaker: 'La bibliothécaire',
        sfx: 'purr',
        dur: 4.8,
        text: 'Chut… Vingt zones coloriées, pas un coup de crayon repéré. Mon plus beau chef-d’œuvre administratif.'
      },
      {
        speaker: 'Narrateur',
        sfx: 'netErr',
        dur: 4.8,
        text: 'Soudain, l’alarme mycologique retentit depuis la réserve patrimoniale ! Vite, la combinaison !'
      }
    ]
  },
  5: {
    cote: 'N5 · FIN',
    eyebrow: 'Cinématique · Réserve patrimoniale',
    title: 'Les manuscrits respirent enfin !',
    beats: [
      {
        speaker: 'La bibliothécaire',
        sfx: 'poof',
        dur: 4.8,
        text: 'Pschhh… Le Grand Mycelium n’est plus qu’un souvenir ! Les ouvrages patrimoniaux sont sauvés.'
      },
      {
        speaker: 'Narrateur',
        sfx: 'ok',
        dur: 4.8,
        text: '« Mulhouse en or » et les précieux manuscrits brillent comme au premier jour sous les voûtes gothiques.'
      },
      {
        speaker: 'Narrateur',
        sfx: 'bell',
        dur: 4.8,
        text: 'Une enveloppe cachetée vous attend à la sortie : la Commission Paritaire d’Avancement vous convoque !'
      }
    ]
  },
  6: {
    cote: 'N6 · FINAL',
    eyebrow: 'Cinématique · Grand Final',
    title: 'Archiviste-Plénipotentiaire !',
    darkTitle: 'Archiviste Suprême de R’lyeh !',
    beats: [
      {
        speaker: 'Président du jury',
        sfx: 'ok',
        dur: 5.0,
        text: 'À l’unanimité solennelle, la Commission vous élève au grade suprême d’Archiviste-Plénipotentiaire !',
        darkText: 'Par les anciens grimoires, la Dark Library vous sacre Archiviste Suprême de R’lyeh !'
      },
      {
        speaker: 'La bibliothécaire',
        sfx: 'purr',
        dur: 4.8,
        text: 'De l’accueil au 8e sous-sol, des champignons au jury… Ce métier n’a décidément rien de calme !'
      },
      {
        speaker: 'Toute la médiathèque',
        sfx: 'end',
        dur: 5.2,
        text: 'Vive la médiathèque ! Et surtout… Silence, on prête ! ★'
      }
    ]
  }
};
