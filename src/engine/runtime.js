// Variables d'état scalaires partagées (liaisons ES Modules vivantes)
export let S = 3;
export const setS = v => { S = v; };

export let LEVEL = 1;
export const setLevelVar = v => { LEVEL = v; };

export let muted = false;
export const setMuted = v => { muted = v; };

export let last = performance.now();
export const setLast = v => { last = v; };

export let WIN_ROWS = [];
export const setWinRows = v => { WIN_ROWS = v; };

export let Q_PUDDLES = [];
export const setQPuddles = v => { Q_PUDDLES = v; };

export let Q_START = { x: 3, y: 17 };
export const setQStart = v => { Q_START = v; };

export let qHeld = [];
export const setQHeld = v => { qHeld = v; };

export let qPad = null;
export const setQPad = v => { qPad = v; };

export const Q_HOLES = [];
export const Q_BULBS = [];
export const Q_HOME = [];
export const Q_DIST = [];
