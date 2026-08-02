import { DivComponent } from "../../common/div-component";
import './book.css';

export class Book extends DivComponent {
    constructor(state, appState) {
        super();
        this.state = state;
        this.appState = appState;
    }

    render() {
        this.el.classList.add('book');
        const isFavourite = this.appState.favourites.find(
            b => b.key == this.appState.key
        );
        this.el.innerHTML += `
            <div>
                <p>name: ${this.state.title}</p>
                <p>author: ${this.state.author_name}</p>
            </div>
            <button class="fav">
                ${isFavourite 
                    ? '<img src="../../static/fav.svg" />' 
                    : '<img src="../../static/notFav.svg" />'
                }
            </button>
        `;

        return this.el
    }
}