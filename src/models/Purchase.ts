import type { Flight } from "../models/Flight";

export interface Purchase {
  _id: string;
  flight: Flight;
  date: Date;
}