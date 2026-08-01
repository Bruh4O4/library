import { DivComponent } from "../../common/div-component";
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
        this.el.innerHTML = `<h2>Найдено: ${this.state.list.length}</h2>`;
        for(const book of this.state.list) {
            this.el.innerHTML += `
                <div class="book" style="border:1px solid black">
                    <p>name:${book.title}</p>
                    <p>author:${book.author_name}</p>
                </div>
            `;
        }

        return this.el
    }
}