// Interface para facilitar el manejo de los datos
export interface Flight {
  _id: string;
  code: string;
  originCountry: string;
  originAirport: string;
  originTimezone: string;
  destinationCountry: string;
  destinationAirport: string;
  destinationTimezone: string;
  departureUTC: string;
  arrivalUTC: string;
}
