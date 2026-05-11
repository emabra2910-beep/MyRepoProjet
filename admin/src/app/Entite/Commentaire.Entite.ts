import { Adherent } from "./Adherent.Entite";
import { Annonces } from "./Annonce.Entite";

export class Commentaire {
    constructor(
        public id? : number,
        public adherent? : Adherent,
        public annonces? : Annonces,
        public comment? : string
){}
}