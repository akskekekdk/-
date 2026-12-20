import { CHAR, ANIMAL } from "./common.js";
import * as camp from "./scene_camp.js";
import * as market from "./scene_market.js";
import * as beach from "./scene_beach.js";
import * as park from "./scene_park.js";
import * as town from "./scene_town.js";
import * as harbor from "./scene_harbor.js";
import * as winter from "./scene_winter.js";
import * as fair from "./scene_fair.js";

// 큰 장면(960x640 한 장) 템플릿들. 문제마다 하나가 무작위로 뽑힌다.
export const TEMPLATES = [camp, market, beach, park, town, harbor, winter, fair];
export const TYPES = Object.assign({ char: CHAR, animal: ANIMAL }, ...TEMPLATES.map((t) => t.types));
