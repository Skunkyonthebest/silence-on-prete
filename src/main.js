// Point d'entrée modulaire de « Silence, on prête ! »
import { mountOverlays } from './render/ui/overlays.js';
import { initArt } from './render/art.js';
import { initLevel3Map } from './engine/collisions-l3.js';
import { sqLoad } from './engine/quests.js';
import { buildButtons, kBuildButtons } from './render/ui/icons.js';
import { qBuildPad } from './entities/level3-loop.js';
import { initPointerInput } from './engine/input-pointer.js';
import { initKeyInput } from './engine/input-keys.js';
import { resize } from './engine/viewport.js';
import { toTitle } from './engine/screens.js';
import { frame } from './engine/loop.js';

mountOverlays();
initArt();
initLevel3Map();
sqLoad();
buildButtons();
kBuildButtons();
qBuildPad();
initPointerInput();
initKeyInput();
resize(true);
toTitle();
requestAnimationFrame(frame);
