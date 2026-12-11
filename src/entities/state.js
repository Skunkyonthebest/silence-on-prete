import { clamp, store } from '../engine/utils.js';

export const COOL = {
  maxLv: clamp(Number(store.get('sop.auraMax')) || 0, 0, 3),
  playingLv: 0,
  mode: null,
  timer: null,
  step: 0,
  noteCd: 0,
  nightFlash: 0,
  bats: [],
  bolt: null,
  nextBolt: 4,
  ravenFly: 0,
  prevState: null,
  prevOv: null
};

export const SQ = {
  data: { ufo: 0, cat: 0, raven: 0, necro: 0, cthulhu: 0, venom: 0 },
  laserCd: 0, laserMax: 30,
  necroCd: 0, necroMax: 30, necroFlash: 0, necroClickCd: 0, necroTapChain: 0,
  cthulhuCd: 0, cthulhuMax: 30, cthulhuTapCd: 0, cthulhuPulse: 0, cthulhuAnim: null,
  venomCd: 0, venomMax: 30, venomTapCd: 0, venomAnim: null,
  tapCd: { cat: 0, raven: 0 },
  notes: [],
  zCurses: [],
  dustPiles: [],
  beam: null,
  ash: [],
  xrayT: 0,
  ufo: null, ufoNext: 15,
  towerCd: 0,
  grimoireHit: {},
  allyRaven: null,
  allyCd: 12,
  p6HintRound: -1,
  p6PawT: 0,
  prevState: null, prevOv: null
};

export const G = {
  state: 'title', clk: 0, t: 0, queue: [], leaving: [], floats: [], flies: [],
  door: 0, catWake: 0, bell: 0, shake: 0, chariot: 0, inFlight: 0, away: 0, busy: 0, combo: 0,
  flash: 0, nextBolt: 6, ravenSay: 0, ravenFlap: 0, nextCaw: 12, tentT: 0, nextTent: 7,
  timers: [], lost: [], lostN: 0, gust: 0, ghost: null, nextGhost: 20, cartGhost: null, cartGhostCd: 1.2, book: null, nextBook: 30, necroT: 0, nextNecro: 20
};
export const D = { text: '', shown: 0 };
export const K = {};
export const Q = { phase: 'none', bulbs: [], ghosts: [], rats: [], pages: [], lanterns: [], dust: [], sparks: [] };
export const P3 = { x: 3, y: 17, dir: null, want: null, speed: 5, anim: 0, face: [0, 1] };
export const M = {};
export const D5 = {};
export const D5_IN = { left: false, right: false, fire: false, ptrX: null, ptrDown: false };
export const P6 = {};
export const HC = {};
