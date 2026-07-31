import { AbstractView } from "../common/view.js";
import onChange from 'on-change';
import { Header } from "../components/header.js";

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
        this.setTitle('Поиск книг');
    }

    appStateHook(path) {
        if(path === 'favourites') {
            this.render();
        }
    }

    render() {
        this.app.innerHTML = '';
        this.renderHeader();
    }

    renderHeader() {
        const header = new Header(this.appState).render();
        this.app.prepend(header);
    }
}