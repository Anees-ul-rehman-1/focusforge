function tasksView() {
    const html = `
        <section class="containers">
            <div class="space-y-2 px-5 py-2 border border-gray-700 w-full rounded-xl">
                <h1 class="text-white font-bold text-2xl">Add New Task</h1>
                <div class="flex flex-col space-y-3 py-3">
                    <input type="text" placeholder="What do you want to accomplish today? (e.g Study for finals)"
                    class="border border-gray-700 p-2 rounded focus-within:border-none focus-within:outline-none focus-within:ring-1 focus-within:ring-accent">
                    <div class="flex gap-3">
                        <select name="Priority" class="flex-1 border border-gray-700 p-2 focus-within:border-accent rounded">
                            <option value=""  selected hidden>Priority</option>
                            <option value="1" class="bg-slate-900 text-white">High</option>
                            <option value="2" class="bg-slate-900 text-white">Medium</option>
                            <option value="3" class="bg-slate-900 text-white">Low</option>
                        </select>
                        <input type="date" onclick="this.showPicker()"
                        class="flex-1 border border-gray-700 p-2 rounded focus-within:border-none focus-within:outline-none focus-within:ring-1 focus-within:ring-accent">  
                    </div>
                    <button class="flex-1 p-2 bg-accent text-white rounded">Add</button>
                </div>
            </diV>
            <div class="p-5 space-y-2 border border-gray-700 w-full rounded-xl flex justify-between flex-wrap">
            <div>
                <span class="py-1 text-accent">Priority</span>
                <div class="flex gap-3 flex-wrap">
                    <button class="px-5 py-1 border border-gray-700 rounded-full bg-accent text-white">All</button>
                    <button class="px-5 py-1 border border-gray-700 rounded-full">High</button>
                    <button class="px-5 py-1 border border-gray-700 rounded-full">Medium</button>
                    <button class="px-5 py-1 border border-gray-700 rounded-full">Low</button>
                </div>
            </div>
                <div>
                    <p>Completed 14/22 Tasks</p>
                </div>
            </div>
        </section>
        <section class="containers flex-wrap">
            <div class="p-4 border grid gap-2 border-gray-700 rounded-xl flex-1 min-w-70">
                <div class="flex justify-between">
                    <div class="flex gap-3">
                        <input type="checkbox" checked>
                        <h3>Finalize AI Pitch Deck</h3>
                        
                    </div>
                    <div class="flex gap-2">
                        <i data-lucide="trash"></i>
                        <i data-lucide="edit"></i>
                    </div>
                </div>
                <div>
                    <span>Due today</span>
                    <span class="bg-red-400 px-5 rounded-full">High</span>
                </div>
            </div>
            <div class="p-4 border grid gap-2 border-gray-700 rounded-xl flex-1 min-w-70">
                <div class="flex justify-between">
                    <div class="flex gap-3">
                        <input type="checkbox" checked>
                        <h3>Finalize AI Pitch Deck</h3>
                        
                    </div>
                    <div class="flex gap-2">
                        <i data-lucide="trash"></i>
                        <i data-lucide="edit"></i>
                    </div>
                </div>
                <div>
                    <span>Due today</span>
                    <span class="bg-red-400 px-5 rounded-full">High</span>
                </div>
            </div>
            <div class="p-4 border grid gap-2 border-gray-700 rounded-xl flex-1 min-w-70">
                <div class="flex justify-between">
                    <div class="flex gap-3">
                        <input type="checkbox" checked>
                        <h3>Finalize AI Pitch Deck</h3>
                        
                    </div>
                    <div class="flex gap-2">
                        <i data-lucide="trash"></i>
                        <i data-lucide="edit"></i>
                    </div>
                </div>
                <div>
                    <span>Due today</span>
                    <span class="bg-red-400 px-5 rounded-full">High</span>
                </div>
            </div>
            <div class="p-4 border grid gap-2 border-gray-700 rounded-xl flex-1 min-w-70">
                <div class="flex justify-between">
                    <div class="flex gap-3">
                        <input type="checkbox" checked>
                        <h3>Finalize AI Pitch Deck</h3>
                        
                    </div>
                    <div class="flex gap-2">
                        <i data-lucide="trash"></i>
                        <i data-lucide="edit"></i>
                    </div>
                </div>
                <div>
                    <span>Due today</span>
                    <span class="bg-red-400 px-5 rounded-full">High</span>
                </div>
            </div>
            <div class="p-4 border grid gap-2 border-gray-700 rounded-xl flex-1 min-w-70">
                <div class="flex justify-between">
                    <div class="flex gap-3">
                        <input type="checkbox" checked>
                        <h3>Finalize AI Pitch Deck</h3>
                        
                    </div>
                    <div class="flex gap-2">
                        <i data-lucide="trash"></i>
                        <i data-lucide="edit"></i>
                    </div>
                </div>
                <div>
                    <span>Due today</span>
                    <span class="bg-red-400 px-5 rounded-full">High</span>
                </div>
            </div>
            <div class="p-4 border grid gap-2 border-gray-700 rounded-xl flex-1 min-w-70">
                <div class="flex justify-between">
                    <div class="flex gap-3">
                        <input type="checkbox" checked>
                        <h3>Finalize AI Pitch Deck</h3>
                        
                    </div>
                    <div class="flex gap-2">
                        <i data-lucide="trash"></i>
                        <i data-lucide="edit"></i>
                    </div>
                </div>
                <div>
                    <span>Due today</span>
                    <span class="bg-red-400 px-5 rounded-full">High</span>
                </div>
            </div>
            <div class="p-4 border grid gap-2 border-gray-700 rounded-xl flex-1 min-w-70">
                <div class="flex justify-between">
                    <div class="flex gap-3">
                        <input type="checkbox" checked>
                        <h3>Finalize AI Pitch Deck</h3>
                        
                    </div>
                    <div class="flex gap-2">
                        <i data-lucide="trash"></i>
                        <i data-lucide="edit"></i>
                    </div>
                </div>
                <div>
                    <span>Due today</span>
                    <span class="bg-red-400 px-5 rounded-full">High</span>
                </div>
            </div>
            <div class="p-4 border grid gap-2 border-gray-700 rounded-xl flex-1 min-w-70">
                <div class="flex justify-between">
                    <div class="flex gap-3">
                        <input type="checkbox" checked>
                        <h3>Finalize AI Pitch Deck</h3>
                        
                    </div>
                    <div class="flex gap-2">
                        <i data-lucide="trash"></i>
                        <i data-lucide="edit"></i>
                    </div>
                </div>
                <div>
                    <span>Due today</span>
                    <span class="bg-red-400 px-5 rounded-full">High</span>
                </div>
            </div>
            <div class="p-4 border grid gap-2 border-gray-700 rounded-xl flex-1 min-w-70">
                <div class="flex justify-between">
                    <div class="flex gap-3">
                        <input type="checkbox" checked>
                        <h3>Finalize AI Pitch Deck</h3>
                        
                    </div>
                    <div class="flex gap-2">
                        <i data-lucide="trash"></i>
                        <i data-lucide="edit"></i>
                    </div>
                </div>
                <div>
                    <span>Due today</span>
                    <span class="bg-red-400 px-5 rounded-full">High</span>
                </div>
            </div>
        </section>
    `;
    return html;
}

function initTasks() {

}

export { tasksView, initTasks }