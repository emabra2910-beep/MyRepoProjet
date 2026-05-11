import { Adherent } from "./Adherent.Entite";

export class Annonce {
    constructor(
        public id? : number,
        public nom? : string,
        public description? : string,
        public lieu? : string,
        public date? : string,
        public image? : string,
        public adherentId? : number,
){}
}