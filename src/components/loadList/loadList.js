import { DivComponent } from "../../common/div-component";
import { Book } from "../book/book";
import './loadList.css';

export class LaodList extends DivComponent {
    constructor(state, appState) {
        super();
        this.state = state;
        this.appState = appState;
    }

    render() {
        this.el.classList.add('list');
        if(this.state.loading){
            this.el.innerHTML = '<div class="loading">Загрузка...</div>';
            return this.el
        }
        this.el.innerHTML = `<h2>Найдено: ${this.state.numFound}</h2>`;
        const listOfBooks = document.createElement('div');
        listOfBooks.classList.add('listOfBooks');
        for(const book of this.state.list) {
            listOfBooks.append(new Book(book, this.appState).render());
        }
        this.el.append(listOfBooks);

        return this.el
    }
}