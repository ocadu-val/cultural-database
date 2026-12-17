import { nanoid } from "nanoid";

export const generateId = () => {
  return nanoid(12);
};

export const generateIdShort = () => {
  return nanoid(8);
};
