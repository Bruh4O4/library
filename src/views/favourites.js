import { AbstractView } from "../common/view.js";
import onChange from 'on-change';
import { Header } from "../components/header.js";
import { LaodList } from "../components/loadList/loadList.js";

export class FavouriteView extends AbstractView {
    constructor(appState) {
        super();
        this.appState = appState;
        this.appState = onChange(this.appState, this.appStateHook.bind(this));
        this.setTitle('Избранные книги');
    }

    destroy() {
        onChange.unsubscribe(this.appState);
    }

    appStateHook(path) {
        if(path === 'favourites') {
            this.render();
        }
    }

    render() {
        const main = document.createElement('div');
        main.classList.add('main');
        const state = {
            list: this.appState.favourites, 
            numFound: this.appState.favourites.length
        };
        main.append(new LaodList(state, this.appState).render());
        this.app.innerHTML = '';
        this.app.append(main);
        this.renderHeader();
    }

    renderHeader() {
        const header = new Header(this.appState).render();
        this.app.prepend(header);
    }
}