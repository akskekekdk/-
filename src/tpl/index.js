import { CHAR } from "./common.js";
import * as fish from "./fish.js";
import * as wok from "./wok.js";
import * as fruit from "./fruit.js";
import * as bread from "./bread.js";
import * as street from "./street.js";
import * as tea from "./tea.js";

export const TEMPLATES = [fish, wok, fruit, bread, street, tea];
export const TYPES = Object.assign({ char: CHAR }, ...TEMPLATES.map((t) => t.types));
