import { DivComponent } from "../common/div-component";
import './header.css'

export class Header extends DivComponent {
    constructor(appState) {
        super();
        this.appState = appState;
    }

    render() {
        this.el.innerHTML = '';
        this.el.classList.add('header');
        this.el.innerHTML = `
            <div>
                <h1>MyLibrary</h1>
            </div>
            <div class="div">
                <a class="search" href="#">Поиск</a>
                <a class="favourites" href="#favourites">Избранное
                <div>${this.appState.favourites.length}</div></a>
            </div>
        `;

        return this.el;
    }
}