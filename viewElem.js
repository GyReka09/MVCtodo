export default class viewElem{
#szuloElem;
#obj;
#index;
constructor(szuloElem,obj,index){
    this.#szuloElem = szuloElem;
    this.#index = index;
    this.#obj = obj;
    this.megjelenit();
}
megjelenit(){
    let text = `<li>
    ${this.#obj} 
    </li><button class= "torles"> Törlés</button><button class="kesz">Kész</button>
    `
}

}