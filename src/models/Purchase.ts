import type { Flight } from "../models/Flight";

// Interface para facilitar el manejo de los datos
export interface Purchase {
  _id: string;
  flight: Flight;
  date: Date;
}