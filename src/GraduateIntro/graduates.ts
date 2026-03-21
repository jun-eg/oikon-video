import { staticFile } from "remotion";
import { Graduate } from "./types";

export const GRADUATES_DIR = "photos";

export function buildGraduate(name: string): Graduate {
  return {
    id: name,
    name,
    photos: [
      staticFile(`${GRADUATES_DIR}/${name}/1.jpg`),
      staticFile(`${GRADUATES_DIR}/${name}/2.jpg`),
      staticFile(`${GRADUATES_DIR}/${name}/3.jpg`),
      staticFile(`${GRADUATES_DIR}/${name}/4.jpg`),
      staticFile(`${GRADUATES_DIR}/${name}/ans.jpg`),
    ],
  };
}

