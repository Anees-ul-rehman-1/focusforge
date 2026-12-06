function focusView() {
    const html =`
        <h1 class="sr-only">Focus Page</h1>
        <section class="containers h-full items-start">
            <div class="space-y-10 w-full">
                <div class="flex p-1 border border-gray-700 rounded-full items-center text-white">
                    <button class="p-3 flex-1 whitespace-nowrap rounded-full cursor-pointer">Focus</button>
                    <button class="p-3 flex-1 whitespace-nowrap rounded-full cursor-pointer">Short Break</button>
                    <button class="p-3 flex-1 whitespace-nowrap bg-accent rounded-full">Long Break</button>
                </div>
                <div class="flex gap-2 items-center justify-center border border-gray-700 rounded-full p-2">
                    <div class="w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_12px_3px_rgba(55,312,291,0.9)]"></div>
                    <p class="truncate text-sm"><b class="font-semibold text-gray-200">Focusing on:</b> Implement Analytics Chart for Arbiter Hacks</p>
                </div>
                <div class="flex flex-col gap-5 justify-center items-center flex-1 min-h-full">
                    <div class="flex flex-col justify-center items-center rounded-full w-50 h-50 border border-gray-400 space-y-1">
                        <span class="font-semibold">SESSION 03</span>
                        <span class="text-white text-4xl font-bold">25 : 00</span>
                        <span>UNTIL 9:05 AM</span>
                    </div>
                    <div class="flex gap-3">
                        <button class="w-15 h-15 md:w-20 md:h-20 flex flex-col p-3 items-center justify-center bg-accent rounded-full cursor-pointer">
                            <i data-lucide="play" class="fill-app stroke-none size-8 md:size-10"></i>
                        </button>
                        <button class="w-15 h-15 md:w-20 md:h-20 flex flex-col p-3 items-center justify-center bg-accent rounded-full cursor-pointer">
                            <i data-lucide="refresh-ccw" class="stroke-black md:size-10"></i>
                        </button>
                    </div>
                </div>
                <div class="p-3 space-y-2">
                    <h3 class="text-xl text-white font-semibold">Ambient Sounds</h3>
                    <div class="flex gap-3">
                        <div class="grid space-y-1 flex-1 justify-center items-center p-2 border border-gray-700 w-20 h-20 rounded">
                            <i data-lucide="cloud-sun-rain" class="size-10 stroke-accent"></i>
                            <span class="text-accent">Rain</span>                           
                        </div>
                        <div class="grid space-y-1 flex-1 justify-center items-center p-2 border border-gray-700 w-20 h-20 rounded">
                            <i data-lucide="coffee" class="size-10"></i>
                            <span>Cafe</span>                           
                        </div>
                        <div class="grid space-y-1 flex-1 justify-center items-center p-2 border border-gray-700 w-20 h-20 rounded">
                            <i data-lucide="headset" class="size-10"></i>
                            <span>Lo-fi</span>                           
                        </div>
                        <div class="grid space-y-1 flex-1 justify-center items-center p-2 border border-gray-700 w-20 h-20 rounded">
                            <i data-lucide="trees" class="size-10"></i>
                            <span>Forest</span>                           
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
    return html;
}

function initFocus() {

}

export { focusView, initFocus }