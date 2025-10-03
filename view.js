export default class view{
    #szuloElem;
    #lista  = [];
    constructor(szuloElem, lista){
        this.#szuloElem = szuloElem;
        this.#lista = lista;
        this.megjelenit();
    }
    megjelenit(){
        for (let index = 0; index < this.#lista.length; index++) {
            let elem = new viewElem(this.#szuloElem, this.#lista[index], index);
        }
    }
}