export const P = {
  ink: '#231a14', wall: '#6f9784', wallS: '#679080',
  wood: '#8a5634', woodD: '#5e3620', woodL: '#b07a45', woodT: '#d9b98a', woodTE: '#b8925e',
  floorA: '#b37b46', floorB: '#a66f3c', floorJ: '#8a5a30',
  rug: '#8e3b3b', rugB: '#d8a94a', rugD: '#6f2c2c',
  metal: '#8d99a3', metalD: '#5f6b75', metalL: '#c3ccd3',
  sky: '#cfe9f3', paper: '#f4e8c8', paperD: '#dcc9a0',
  brass: '#e0b04a', brassD: '#a97c22', red: '#d9523f', green: '#6cc26a', blue: '#3d6fb6', amber: '#ffb547',
  skins: ['#f6d3b3', '#e9b98f', '#c98e62', '#a86f47', '#7a4e32', '#5c3a26'],
  hair: ['#2b1d16', '#5a3a22', '#8a5a2b', '#c98a3a', '#e3c16f', '#b8b2a8', '#e8e4dc', '#a33a2a', '#1e1e2a'],
  cloth: ['#d9523f', '#3d6fb6', '#e0b04a', '#4f9a5a', '#8a5aa8', '#e27d3a', '#2f3e5c', '#c46b8a', '#3a8f8f', '#7b8a3a', '#efe3c8', '#5a5a66'],
  pants: ['#2f3e5c', '#3a3a44', '#5a4632', '#4a5a7a', '#6b5a4a', '#2b2b33'],
  spines: ['#c8443a', '#3d6fb6', '#e0b04a', '#4f9a5a', '#8a5aa8', '#e27d3a', '#efe3c8', '#2f3e5c', '#b0584a', '#6aa0a8', '#d88a9a', '#7b8a3a']
};
export const CART_COLORS = ['#c8443a', '#3d6fb6', '#e0b04a', '#4f9a5a', '#8a5aa8', '#efe3c8', '#e27d3a', '#2f3e5c', '#6aa0a8', '#d88a9a'];
// l'héroïne : cheveux noirs un peu bouclés (au carré), lunettes, teint légèrement mat, petite touche gothique
export const AGENT = { skin: '#d6a07a', hair: '#1c1719', hairStyle: 'wavy', shirt: '#3a2440', shirtS: '#2a1a30', pants: '#2a2530', shoes: '#15121a',
  glasses: true, thinGlasses: true, glassesC: '#6a2a48', legH: 6, badge: true, dress: true, goth: true, lips: '#b04a64',
  smile: true, blush: true, rose: true };                                     // souriante, joues rosées, une rose dans les cheveux

export const BUBBLE = {
  '?': ['.###.', '#...#', '...#.', '..#..', '.....', '..#..'],
  '!': ['..#..', '..#..', '..#..', '..#..', '.....', '..#..'],
  heart: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'],
  '#': ['.#.#.', '#####', '.#.#.', '#####', '.#.#.', '.....']
};
export const ICON_PAT = {
  PRET: ['............', '######......', '#haaa#...#..', '#hggg#...##.', '#haaa#######', '#haaa#...##.', '#haad#...#..', '#hddd#......', '######......', '............'],
  RETOUR: ['......######', '...#..#haaa#', '...##.#hggg#', '#######haaa#', '...##.#haaa#', '...#..#haad#', '......#hddd#', '......#dddd#', '......######', '............'],
  INSCR: ['............', '############', '#ppggpppppp#', '#ppaa#phhpp#', '#paaaappppp#', '#paaa#phhpp#', '#pppppppppp#', '############', '............', '............'],
  RENOUV: ['..#.....#...', '############', '#hhhhhhhhhh#', '############', '#ppppppppgp#', '#pppppppgpp#', '#pgppppgppp#', '#ppgppgpppp#', '#pppggppppp#', '############'],
  RESA: ['############', '#ha.#...#..#', '#aa.#.p.#..#', '#dd.#.p.#..#', '############', '#...#.ha#..#', '#...#.aa#..#', '#...#.dd#..#', '############', '............'],
  ORIENT: ['.....#......', '.########...', '.#hhhhhhh#..', '.#aaaaaaaa#.', '.#ddddddd#..', '.########...', '.....#......', '.....#......', '.....#......', '...#####....'],
  CART: ['.a.b.cc.b...', '.a.b.cc.b.a.', '.a.b.cc.b.a.', '############', '#.b.cc.b.a.#', '#.b.cc.b.a.#', '############', '#..........#', '.##......##.', '.#w......w#.']
};
export const ICON_MAP = {
  PRET: { a: '#d9523f', h: '#ff8a70', d: '#9c2d20', g: '#f4d270' },
  RETOUR: { a: '#3d6fb6', h: '#6ea2ea', d: '#254a84', g: '#f4d270' },
  INSCR: { a: '#e0b04a', g: '#f6d474', h: '#5a4636', p: '#fffaf0' },
  RENOUV: { h: '#58b862', g: '#2d7c42', p: '#fffaf0' },
  RESA: { a: '#8a5aa8', h: '#b886d8', d: '#5c3674', p: '#fffaf0' },
  ORIENT: { a: '#e0b04a', h: '#fae086', d: '#a97c22' },
  CART: { a: '#d9523f', b: '#3d6fb6', c: '#e0b04a', w: '#c6d4e2' }
};
export const STAR = ['....#....', '...###...', '#########', '.#######.', '..#####..', '.###.###.', '.##...##.', '.#.....#.'];
