import { DivComponent } from "../../common/div-component";
import './book.css';

export class Book extends DivComponent {
    constructor(book, appState) {
        super();
        this.book = book;
        this.appState = appState;
        this.isFavourite = this.appState.favourites.find(
            b => b.key == this.book.key
        );
    }

    #favourite() {
        if(this.isFavourite) {
            this.appState.favourites = this.appState.favourites.filter(
                b => b.key !== this.book.key
            );
        } else {
            this.appState.favourites.push(this.book);
        }
    }

    render() {
        this.el.innerHTML = '';
        this.el.classList.add('book');
        this.el.innerHTML += `
            <div>
                <p>Название: ${this.book.title}</p>
                <p>Автор: ${this.book.author_name}</p>
            </div>
            <button class="fav_but">
                ${this.isFavourite 
                    ? '<img src="../../dist/static/fav.svg" />' 
                    : '<img src="../../dist/static/notFav.svg" />'
                }
            </button>
        `;
        this.el.querySelector('.fav_but').addEventListener('click', () => this.#favourite());

        return this.el
    }
}