const sales = [
    {
        name: "Eid Offer",
        image: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
            "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80",
        ],
        description: "This is a Test Eid Offer",
        discount: "10%",
        startDate: "2022-01-01",
        endDate: "2022-01-01",
    },
];

export default function Sales() {
    return (
        <div className="px-4 py-10 space-y-6">
            {sales.map((sale, idx) => (
                <div key={idx} className="relative rounded-2xl h-60 w-full overflow-hidden flex">

                    {/* ── LEFT — first image, always full height ── */}
                    <div className="relative h-full w-1/2 flex-shrink-0">
                        <img
                            src={sale.image[0]}
                            alt={sale.name}
                            className="w-full h-full object-cover"
                        />
                        {/* dark overlay */}
                        <div className="absolute inset-0 bg-black/40" />
                        {/* offer name + discount */}
                        <div className="absolute inset-0 flex flex-col justify-end p-5">
                            <span className="bg-orange-500 text-white text-xs font-black px-2.5 py-1 rounded-lg w-fit mb-2">
                                -{sale.discount} OFF
                            </span>
                            <h2 className="text-white font-black text-2xl">{sale.name}</h2>
                            <p className="text-white/70 text-xs mt-1">{sale.description}</p>
                        </div>
                    </div>

                    {/* ── RIGHT — remaining images stacked ── */}
                    <div className="flex flex-col h-full w-1/2 flex-shrink-0">
                        {sale.image.slice(1).map((img, i) => (
                            <div
                                key={i}
                                // divide height equally among remaining images
                                style={{ height: `${100 / (sale.image.length - 1)}%` }}
                                className="relative overflow-hidden">
                                <img
                                    src={img}
                                    alt={`${sale.name} ${i + 2}`}
                                    className="w-full h-full object-cover"
                                />
                                {/* thin divider line between stacked images */}
                                {i < sale.image.length - 2 && (
                                    <div className="absolute bottom-0 left-0 right-0 h-px bg-white/30" />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* ── end date badge ── */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-gray-700 text-xs font-bold px-3 py-1.5 rounded-xl">
                        Ends {new Date(sale.endDate).toLocaleDateString('en-GB', { day:'numeric', month:'short' })}
                    </div>
                </div>
            ))}
        </div>
    );
}