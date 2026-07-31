import { MainView } from "./views/main.js";
import '../static/global.css'

class App {
    routes = [
        {path: '', view: MainView}
    ];
    appState = {
        favourites: []
    };

    constructor() {
        window.addEventListener('hashchange', this.route.bind(this));
        this.route();
    }

    route() {
        if(this.currentView) {
            this.currentView.destroy();
        }
        const view = this.routes.find(r => r.path == location.hash.slice(1)).view || this.routes[0];
        this.currentView = new view(this.appState);
        this.currentView.render();
    }
}

new App();