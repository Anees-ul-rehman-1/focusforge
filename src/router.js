import { homeView, initHome } from "./views/home.js";
import { statsView, initStats } from "./views/stats.js";
import { tasksView, initTasks } from "./views/tasks.js";
import { focusView, initFocus } from "./views/focus.js";

const routes = {
    '/': { view: homeView, init: initHome },
    '/focus': { view: focusView, init: initFocus },
    '/tasks': { view: tasksView, init: initTasks },
    '/stats': { view: statsView, init: initStats },
}

function router() {
    const path = location.pathname;
    const route = routes[path];
    const currPage = document.getElementById("mainContent");

    if (route) {
        currPage.innerHTML = route.view();
        route.init();
        lucide.createIcons();
        document.querySelectorAll('[data-link]').forEach(link => {
            // const text = link.querySelector('i')
            if (link.pathname == path) {
                link.classList.add("sm:bg-slate-700/80");
                link.classList.add("text-accent");
            } else {
                link.classList.remove("sm:bg-slate-700/80");
                link.classList.remove("text-accent");
            }
        })
    } else {
        currPage.innerHTML = `<h1 class="text-3xl font-bold">404 - Page Not Found!</h1>
                              <p>Path: &nbsp;&nbsp;&nbsp;&nbsp;${path}</p>`;
    }
}

export { router };