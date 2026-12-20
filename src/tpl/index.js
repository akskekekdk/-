import { CHAR } from "./common.js";
import * as fish from "./fish.js";
import * as wok from "./wok.js";
import * as fruit from "./fruit.js";
import * as bread from "./bread.js";
import * as street from "./street.js";
import * as tea from "./tea.js";
import * as park from "./park.js";
import * as subway from "./subway.js";
import * as cafe from "./cafe.js";
import * as playground from "./playground.js";
import * as beach from "./beach.js";
import * as barber from "./barber.js";

export const TEMPLATES = [fish, wok, fruit, bread, street, tea, park, subway, cafe, playground, beach, barber];
export const TYPES = Object.assign({ char: CHAR }, ...TEMPLATES.map((t) => t.types));
