import { AbstractView } from "../common/view.js";
import onChange from 'on-change';
import { Header } from "../components/header.js";
import { Search } from "../components/search/search.js";

export class MainView extends AbstractView {
    state = {
        list: [],
        laoding: false,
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

    appStateHook(path) {
        if(path === 'favourites') {
            this.render();
        }
    }

    async stateHook(path) {
        if(path === 'searchQuery') {
            this.state.laoding = true;

            try {
                const data = await this.laodList(this.state.searchQuery, this.state.offset);
                this.state.list = data.docs;
            } catch (error) {
                console.error("Ошибка при получении книг:", error);
            } finally {
                this.state.loading = false;
            }
        }
    }

    async laodList(q, offset) {
        const res = await fetch(`https://openlibrary.org/search.json?q=${q}&offset=${offset}`);
        if (!res.ok) {
            throw new Error(`Ошибка сети: ${res.status}`);
        }
        return res.json();
    }

    render() {
        this.app.innerHTML = '';
        this.app.append(new Search(this.state).render());
        this.renderHeader();
    }

    renderHeader() {
        const header = new Header(this.appState).render();
        this.app.prepend(header);
    }
}