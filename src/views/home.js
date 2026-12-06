function homeView() {
    const html = `
    <h1 class="sr-only">Dashboard Overview</h1>

    <section class="containers">
        <div class="space-y-2 p-4 border border-gray-700 rounded-xl flex-1 min-w-60">
            <h2 class="text-xl md:text-2xl font-semibold">Daily Motivation</h2>
            <p class="text-2xl font-bold text-white">"Focus on being productive instead of just busy."---Tim Ferriss</p>
        </div>
    </section>

    <section class="containers items-stretch">
        <!-- TODAY'S FOCUSED STREAK -->
        <div class="space-y-2 p-4 border border-gray-700 rounded-xl flex-1 min-w-60">
            <h2 class="text-xl md:text-2xl font-semibold">Today's Focused Minutes</h2>
            <div class="flex justify-between">
                <div class="grid">
                    <strong class="text-2xl sm:text-4xl text-accent">215</strong>
                    <span>Goal: 300 min</span>
                </div>
                <div class="flex justify-center items-center rounded-full w-17 h-17 bg-accent-glow">
                    <div class="flex justify-center items-center rounded-full w-13 h-13 bg-gray-800">
                        <strong>100%</strong>
                    </div>
                </div>
            </div>
        </div>

        <!-- CURRENT HABIT STREAK -->
        <div class="space-y-2 p-4 border border-gray-700 rounded-xl flex-1 min-w-60">
            <h2 class="text-xl md:text-2xl font-semibold">Current Habit Streak</h2>
            <div class="flex justify-between">
                <div class="grid">
                    <strong class="text-2xl sm:text-4xl text-accent">12 Days</strong>
                    <span>🔥Daily Coding</span>
                </div>
            </div>
        </div>

        <!-- COMPLETED TASKS THIS WEAK -->
        <div class="space-y-2 p-4 border border-gray-700 rounded-xl flex-1 min-w-60">
            <h2 class="text-xl md:text-2xl font-semibold">Completed Tasks This Weak</h2>
            <div class="flex justify-between">
                <div class="grid">
                    <strong class="text-2xl sm:text-4xl text-accent">17</strong>
                    <span>✓ 08 Pending</span>
                </div>
            </div>
        </div>
    </section>

    <!-- High Priority and Quick Start -->
    <section class="containers">
        <div class="task-list space-y-2 p-4 border border-gray-700 rounded-xl flex-1 min-w-60 max-h-90 overflow-y-auto">
            <h2 class="text-xl md:text-2xl font-semibold">High Priority Tasks</h2>
            <div class="grid divide-y divide-gray-700">
                <div class="flex items-center gap-3 p-3">
                    <input id="task-1" type="checkbox" checked>
                    <label for="task-1" class="whitespace-nowrap">Implement Analytics Chart for Arbiter Hacks</label>
                    <span class="px-5 py-1 text-white text-center rounded-xl bg-red-400">High</span>
                </div>
                <div class="flex items-center gap-3 p-3">
                    <input id="task-2" type="checkbox" checked>
                    <label for="task-2">Debug Mobile Responsive Issues</label>
                    <span class="px-5 py-1 text-white text-center rounded-xl bg-red-400">High</span>
                </div>                
                <div class="flex items-center gap-3 p-3">
                    <input id="task-3" type="checkbox" checked>
                    <label for="task-3">Finalize README.md for CodeFest</label>
                    <span class="px-5 py-1 text-white text-center rounded-xl bg-orange-400">Medium</span>
                </div>                
                <div class="flex items-center gap-3 p-3">
                    <input id="task-4" type="checkbox" checked>
                    <label for="task-4">Prepare Demo Video Presentation</label>
                    <span class="px-5 py-1 text-white text-center rounded-xl bg-red-400">High</span>
                </div>                
                <div class="flex items-center gap-3 p-3">
                    <input id="task-5" type="checkbox" checked>
                    <label for="task-5">Implement Analytics Chart for Arbiter Hacks</label>
                    <span class="px-5 py-1 text-white text-center rounded-xl bg-orange-400">High</span>
                </div>            
            </div>
        </div>
        <div class="flex gap-3 flex-1">
            <div class="space-y-4 p-4 border border-gray-700 rounded-xl flex-1 min-w-60 sm:min-h-90">
                <h2 class="text-xl md:text-2xl font-semibold">Quck Start Focus Sessions</h2>
                <select class="w-full border border-gray-700 p-2 rounded  focus-within:border-accent" name="tasks List" aria-label="Select task to Start quick">
                   <option value="" hidden selected>Select Task</option>
                   <option value="1" class="bg-slate-900 text-white">Implement Analytic Chart for Arbiter Hacks</option>
                   <option value="2" class="bg-slate-900 text-white">Debug Mobile Responsive Issue</option>
                   <option value="3" class="bg-slate-900 text-white">Finalize Demo Video Presentation</option>
                </select>
            <div class="flex flex-wrap gap-2">
                <button type="button" class="inline-flex flex-1 min-w-20 shrink-0 items-center justify-center p-3 text-sm font-medium leading-none bg-gray-700/30 rounded-xl">25 min</button>
                <button type="button" class="inline-flex flex-1 min-w-20 shrink-0 items-center justify-center p-3 text-sm font-medium leading-none bg-gray-700/30 rounded-xl">50 min</button>
                <button type="button" class="inline-flex flex-1 min-w-20 shrink-0 items-center justify-center p-3 text-sm font-medium leading-none bg-gray-700/30 rounded-xl">90 min</button>
                <button type="button" class="inline-flex flex-1 min-w-20 shrink-0 items-center justify-center p-3 text-sm font-medium leading-none bg-gray-700/30 rounded-xl">Custom</button>
            </div>
            <button type="button" class="p-3 text-center w-full bg-accent rounded-xl text-white font-semibold">Start Focus</button>
            </div>
        </div>
    </section> 
            
    `
    return html;
}

function initHome() {

}


export { homeView, initHome }