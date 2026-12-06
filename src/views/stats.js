function statsView() {
    const html = `
            <h1 class="sr-only">Habits and Stats Overview</h1>
           <section class="containers items-stretch">
                <div class="space-y-2 p-3 flex justify-between  flex-col border border-gray-700 rounded-xl flex-1">
                    <h3 class="flex gap-2"><i data-lucide="circle-check-big"></i> Tasks Completed</h3>
                    <div class="flex justify-between items-end">
                        <span class="text-2xl md:text-3xl font-bold text-accent">17</span>
                        <div class="flex items-center px-4 py-1 text-[10px] gap-2 bg-[#234b4a] text-accent rounded-xl">+ 12% <i data-lucide="stairs-arrow-up-right" class="size-3"></i></div>
                    </div>
                </div>
                <div class="space-y-2 flex flex-col justify-between p-3 border border-gray-700 rounded-xl flex-1">
                    <h3 class="flex gap-2"><i data-lucide="flame"></i>Habits Met Today</h3>
                    <div class="flex justify-between items-center">
                        <span class="text-2xl md:text-3xl font-bold text-accent">2/4</span>
                        <span>50%</span>
                    </div>
                    <div class="bg-gray-700 h-3 rounded-full">
                        <div class="bg-accent h-3 rounded-full w-1/2"></div>
                    </div>
                </div>
                <div class="space-y-2 p-3 flex flex-col justify-between border border-gray-700  rounded-xl flex-1">
                    <h3 class="flex gap-2"><i data-lucide="trophy"></i>Best Active Streak</h3>
                    <div class="flex justify-between items-center">
                        <span class="text-accent text-2xl md:text-3xl font-bold">12 Days</span>
                        <i data-lucide="flame" class="fill-orange-500 stroke-0"></i>
                    </div>
                </div>
                <div class="space-y-2 p-3 flex flex-col justify-between border border-gray-700 rounded-xl flex-1">
                    <h3 class="flex gap-2"><i data-lucide="clock"></i>Weekly Focus</h3>
                    <span class="text-accent text-2xl md:text-3xl font-bold">2.74 hrs</span>
                </div>
           </section>    
           <section class="containers items-stretch">
                <div class="border border-gray-700 p-3 flex-1 space-y-4 rounded-xl">
                    <div class="flex justify-between items-center">
                        <h3 class="text-white text-xl font-semibold">Daily Habits Checklist</h3>
                        <button class="flex gap-1 bg-accent text-white px-2 py-1 rounded text-center whitespace-nowrap"><i data-lucide="plus"></i>Add Habit</button>
                    </div>
                    <div class="flex flex-col gap-3 divide-y divide-gray-700">
                        <div class="flex justify-between items-center py-2">
                            <div class="flex gap-3"><input type="checkbox"><h3>Read 15 Pages</h3></div>
                            <div class="flex gap-1">
                                <i data-lucide="edit"  class="size-5"></i>
                                <i data-lucide="trash" class="size-5"></i>
                            </div>
                        </div>
                        <div class="flex justify-between items-center py-2">
                            <div class="flex gap-3"><input type="checkbox"><h3>Read 15 Pages</h3></div>
                            <div class="flex gap-1">
                                <i data-lucide="edit"  class="size-5"></i>
                                <i data-lucide="trash" class="size-5"></i>
                            </div>
                        </div>
                        <div class="flex justify-between items-center py-2">
                            <div class="flex gap-3"><input type="checkbox"><h3>Read 15 Pages</h3></div>
                            <div class="flex gap-1">
                                <i data-lucide="edit"  class="size-5"></i>
                                <i data-lucide="trash" class="size-5"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="border border-gray-700 p-3 flex-1 rounded-xl">
                    <h3 class="text-white text-xl font-semibold">Weekly Focus Hours</h3>
                </div>
           </section>
           <section>
                <div class="flex justify-between space-y-3">
                    <h3 class="text-white text-xl font-semibold">30-Day Activity Heatmap</h3>
                    <div class="flex gap-2 items-center">
                        <span>Less</span>
                        <div class="w-3 h-3 rounded-[1px] bg-teal-100"></div>
                        <div class="w-3 h-3 rounded-[1px] bg-teal-200"></div>
                        <div class="w-3 h-3 rounded-[1px] bg-teal-300"></div>
                        <div class="w-3 h-3 rounded-[1px] bg-teal-500"></div>
                        <div class="w-3 h-3 rounded-[1px] bg-teal-900"></div>
                        <span>More</span>
                    </div>
                </div>
                <div class="flex flex-wrap gap-3 p-4 border border-gray-700 rounded-xl">
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-100"></div>
                      <span class="text-[12px]">Day 1</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-200"></div>
                      <span class="text-[12px]">Day 2</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-900"></div>
                      <span class="text-[12px]">Day 3</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-500"></div>
                      <span class="text-[12px]">Day 4</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-300"></div>
                      <span class="text-[12px]">Day 5</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-slate-700"></div>
                      <span class="text-[12px]">Day 6</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-300"></div>
                      <span class="text-[12px]">Day 7</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-500"></div>
                      <span class="text-[12px]">Day 8</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-900"></div>
                      <span class="text-[12px]">Day 9</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-200"></div>
                      <span class="text-[12px]">Day 10</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-100"></div>
                      <span class="text-[12px]">Day 11</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-300"></div>
                      <span class="text-[12px]">Day 12</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-900"></div>
                      <span class="text-[12px]">Day 13</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-500"></div>
                      <span class="text-[12px]">Day 14</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-900"></div>
                      <span class="text-[12px]">Day 15</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-500"></div>
                      <span class="text-[12px]">Day 16</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-500"></div>
                      <span class="text-[12px]">Day 17</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-900"></div>
                      <span class="text-[12px]">Day 18</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-300"></div>
                      <span class="text-[12px]">Day 19</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-500"></div>
                      <span class="text-[12px]">Day 20</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-900"></div>
                      <span class="text-[12px]">Day 21</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-500"></div>
                      <span class="text-[12px]">Day 22</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-300"></div>
                      <span class="text-[12px]">Day 23</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-200"></div>
                      <span class="text-[12px]">Day 24</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-100"></div>
                      <span class="text-[12px]">Day 25</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-300"></div>
                      <span class="text-[12px]">Day 26</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-500"></div>
                      <span class="text-[12px]">Day 27</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-900"></div>
                      <span class="text-[12px]">Day 28</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-300"></div>
                      <span class="text-[12px]">Day 29</span>
                    </div>
                    <div class="gap-1 flex flex-col justify-center items-center">
                      <div class="w-5 h-5 md:w-10 md:h-10 rounded-[1px] bg-teal-200"></div>
                      <span class="text-[12px]">Day 30</span>
                    </div>
                    
                </div>
           </section>
    `;
    return html;
}

function initStats() {

}

export { statsView, initStats }