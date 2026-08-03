import { AbstractView } from "../common/view.js";
import onChange from 'on-change';
import { Header } from "../components/header.js";
import { Search } from "../components/search/search.js";
import { LaodList } from "../components/loadList/loadList.js";

export class MainView extends AbstractView {
    state = {
        list: [],
        numFound: 0,
        loading: false,
        searchQuery: undefined,
        offset: 0
    };

    constructor(appState) {
        super();
        this.appState = appState;
        this.appState = onChange(this.appState, this.appStateHook.bind(this));
        this.state = onChange(this.state, this.stateHook.bind(this));
        this.setTitle('Поиск книг');
    }

    destroy() {
        onChange.unsubscribe(this.appState);
        onChange.unsubscribe(this.state);
    }

    appStateHook(path) {
        if(path === 'favourites') {
            this.render();
        }
    }

    async stateHook(path) {
        if(path === 'searchQuery') {
            this.state.loading = true;
            try {
                const data = await this.loadingList(this.state.searchQuery, this.state.offset);
                this.state.list = data.docs;
                this.state.numFound = data.numFound;
                this.state.loading = false;
            } catch (error) {
                console.error("Ошибка при получении книг:", error);
            }
        }
        if(path === 'list' || path === 'loading') {
            this.render();
        }
    }

    async loadingList(q, offset) {
        const res = await fetch(`https://openlibrary.org/search.json?q=${q}&offset=${offset}`);
        if (!res.ok) {
            throw new Error(`Ошибка сети: ${res.status}`);
        }
        return res.json();
    }

    render() {
        const main = document.createElement('div');
        main.classList.add('main');
        main.append(new Search(this.state).render());
        main.append(new LaodList(this.state, this.appState).render());
        this.app.innerHTML = '';
        this.app.append(main);
        this.renderHeader();
    }

    renderHeader() {
        const header = new Header(this.appState).render();
        this.app.prepend(header);
    }
}