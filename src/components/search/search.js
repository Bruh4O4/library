import { DivComponent } from "../../common/div-component";
import './search.css';

export class Search extends DivComponent {
    constructor(state) {
        super();
        this.state = state;
    }

    search() {
        const value = this.el.querySelector('input').value;
        this.state.searchQuery = value;
    }

    render() {
        this.el.innerHTML = '';
        this.el.classList.add('search_input');
        this.el.innerHTML = `
            <input 
                type="text"
                placeholder="Найти книгу или автора..."
                class="search"
                value="${this.state.searchQuery || ''}"
            >
            <button class="search_but">Поиск</button>
        `;
        this.el.querySelector('.search_but').addEventListener('click', this.search.bind(this));
        this.el.querySelector('input').addEventListener('keydown', (event) => {
            if(event.code == 'Enter') this.search();
        })

        return this.el;
    }
}