export default function Section01() {
    return (
        <div className="my-10 bg-orange-400 shadow-2xl">
            <section>
                {/* ← stack vertically on mobile, row on md+ */}
                <div className="flex flex-col md:flex-row">

                    {/* LEFT — full width mobile, half on md+ */}
                    <div className="w-full md:w-1/2 py-10 px-7">
                        <div className="relative w-full h-64 md:h-full shadow-xl">
                            <img className="w-full h-full object-cover"
                                src="https://i.ibb.co.com/Fb0DyB7f/healthy-vegetables-old-dark-background.jpg"
                                alt="healthy vegetables" />
                            <div className="absolute inset-0 bg-black/40" />
                            <div className="w-full h-full absolute inset-0 flex items-end justify-start p-10">
                                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white">FRESH GROCERIES</h1>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT — full width mobile, half on md+ */}
                    <div className="w-full md:w-1/2 py-10 px-7">

                        {/* upper row */}
                        <div className="flex gap-5 h-40 md:h-1/2">
                            <div className="relative w-1/2 overflow-hidden">
                                <img className="w-full h-full object-cover"
                                    src="https://i.ibb.co.com/rKjRvDR6/healthy-vegetables-wooden-table-1.jpg"
                                    alt="vegetables on table" />
                                <div className="absolute inset-0 bg-black/40" />
                                <div className="w-full h-full absolute inset-0 flex items-start justify-start p-10">
                                    <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">VEGETABLES</h1>
                                </div>
                            </div>
                            <div className="relative w-1/2 overflow-hidden">
                                <img className="w-full h-full object-cover"
                                    src="https://i.ibb.co.com/xK0NghKm/front-view-different-fruits-fresh-apples-pears-plums-oranges-dark-background-fruit-composition-rainb.jpg"
                                    alt="fruits" />
                                     <div className="absolute inset-0 bg-black/40" />
                            <div className="w-full h-full absolute inset-0 flex items-start justify-start p-10">
                                <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">FRUITS</h1>
                            </div>
                            </div>
                        </div>

                        {/* lower row */}
                        <div className="flex gap-5 h-40 md:h-1/2 mt-5">
                            <div className="relative w-1/2 overflow-hidden">
                                <img className="w-full h-full object-cover"
                                    src="https://i.ibb.co.com/tpX90t1N/close-up-futuristic-soft-drink.jpg"
                                    alt="soft drink" />
                                     <div className="absolute inset-0 bg-black/40" />
                            <div className="w-full h-full absolute inset-0 flex items-start justify-start p-10">
                                <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">DRINKS</h1>
                            </div>
                            </div>
                            <div className="relative w-1/2 overflow-hidden">
                                <img className="w-full h-full object-cover"
                                    src="https://i.ibb.co.com/V0XQL54q/bath-products-with-salt-toothbrush-sponge-hairbrush-blue-background.jpg"
                                    alt="bath products" />
                                     <div className="absolute inset-0 bg-black/40" />
                            <div className="w-full h-full absolute inset-0 flex items-start justify-start p-10">
                                <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">TOILETRIES</h1>
                            </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
