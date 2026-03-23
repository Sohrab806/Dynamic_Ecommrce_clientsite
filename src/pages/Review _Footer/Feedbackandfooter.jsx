import { useState } from 'react';
import { StarFilled } from '@ant-design/icons';

/* ─────────────────────────────────────
   DEMO REVIEWS DATA
───────────────────────────────────── */
const REVIEWS = [
    {
        id: 1,
        name: 'Fatima Rahman',
        avatar: 'FR',
        color: 'bg-rose-400',
        rating: 5,
        date: '2 days ago',
        product: 'Fresh Organic Tomatoes',
        text: 'Absolutely love this shop! The vegetables were incredibly fresh, delivered right to my door within hours. Will definitely order again every week.',
    },
    {
        id: 2,
        name: 'Arif Hossain',
        avatar: 'AH',
        color: 'bg-blue-400',
        rating: 5,
        date: '5 days ago',
        product: 'Mixed Fruit Basket',
        text: 'Best quality fruits I have ever ordered online. The mangoes were perfectly ripe and the packaging was excellent. Zero damage on delivery.',
    },
    {
        id: 3,
        name: 'Sadia Islam',
        avatar: 'SI',
        color: 'bg-emerald-400',
        rating: 4,
        date: '1 week ago',
        product: 'Dairy & Milk Bundle',
        text: 'Great service and super fast delivery. The milk was fresh and prices are very reasonable compared to local markets. Highly recommend!',
    },
    {
        id: 4,
        name: 'Karim Uddin',
        avatar: 'KU',
        color: 'bg-violet-400',
        rating: 5,
        date: '2 weeks ago',
        product: 'Spice Collection Pack',
        text: 'The spices are incredibly aromatic and authentic. You can tell these are sourced directly from farmers. My cooking has improved so much!',
    },
    {
        id: 5,
        name: 'Nusrat Jahan',
        avatar: 'NJ',
        color: 'bg-amber-400',
        rating: 5,
        date: '2 weeks ago',
        product: 'Bath & Body Essentials',
        text: 'Surprised by how good the personal care products are. All natural ingredients, smells amazing. The price is unbeatable for the quality.',
    },
    {
        id: 6,
        name: 'Mahmud Ali',
        avatar: 'MA',
        color: 'bg-teal-400',
        rating: 4,
        date: '3 weeks ago',
        product: 'Fresh Juice Pack',
        text: 'Ordered the fresh juice pack and it was delivered cold and fresh. Great variety and the kids loved every single one. Will order the bigger pack next time.',
    },
];

/* ─────────────────────────────────────
   STAR DISPLAY
───────────────────────────────────── */
const Stars = ({ rating }) => (
    <div className="flex gap-0.5">
        {[1,2,3,4,5].map(i => (
            <StarFilled key={i}
                className={`text-xs ${i <= rating ? 'text-amber-400' : 'text-gray-200'}`} />
        ))}
    </div>
);

/* ─────────────────────────────────────
   REVIEW CARD
───────────────────────────────────── */
const ReviewCard = ({ review, style }) => (
    <div style={style}
        className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4">

        {/* Quote mark */}
        <div className="text-5xl font-black text-orange-100 leading-none select-none">"</div>

        {/* Text */}
        <p className="text-sm text-gray-600 leading-relaxed -mt-4 flex-1">
            {review.text}
        </p>

        {/* Product tag */}
        <span className="text-xs font-bold text-orange-500 bg-orange-50 px-3 py-1 rounded-lg w-fit">
            🛒 {review.product}
        </span>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-50">
            <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-2xl ${review.color} flex items-center justify-center text-white text-xs font-black flex-shrink-0`}>
                    {review.avatar}
                </div>
                <div>
                    <p className="text-sm font-black text-gray-800">{review.name}</p>
                    <p className="text-xs text-gray-400">{review.date}</p>
                </div>
            </div>
            <Stars rating={review.rating} />
        </div>
    </div>
);

/* ═════════════════════════════════════
   FEEDBACK SECTION
═════════════════════════════════════ */
export function CustomerFeedback() {
    const avg = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1);

    return (
        <section className="py-16 px-4 bg-gradient-to-b from-orange-50/50 to-white">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <p className="text-xs font-black text-orange-500 uppercase tracking-widest mb-2">— What Customers Say</p>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-800 leading-tight">
                            Real Reviews.<br />
                            <span className="text-orange-500">Real People.</span>
                        </h2>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-6">
                        <div className="text-center">
                            <p className="text-4xl font-black text-gray-800">{avg}</p>
                            <Stars rating={5} />
                            <p className="text-xs text-gray-400 mt-1">Average rating</p>
                        </div>
                        <div className="w-px h-14 bg-gray-200" />
                        <div className="text-center">
                            <p className="text-4xl font-black text-gray-800">2.4k+</p>
                            <p className="text-xs text-gray-400 mt-1">Happy customers</p>
                        </div>
                        <div className="w-px h-14 bg-gray-200" />
                        <div className="text-center">
                            <p className="text-4xl font-black text-gray-800">98%</p>
                            <p className="text-xs text-gray-400 mt-1">Would recommend</p>
                        </div>
                    </div>
                </div>

                {/* Cards grid — staggered animation via inline style */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {REVIEWS.map((review, i) => (
                        <ReviewCard
                            key={review.id}
                            review={review}
                            style={{ animationDelay: `${i * 80}ms` }}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}

/* ═════════════════════════════════════
   FOOTER
═════════════════════════════════════ */
export function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email.trim()) { setSubscribed(true); setEmail(''); }
    };

    return (
        <footer className="bg-gray-900 text-white">

            {/* ── Top band ── */}
            <div className="bg-orange-500 px-4 py-5">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <p className="font-black text-white text-lg">🌿 Get fresh deals in your inbox</p>
                        <p className="text-orange-100 text-sm">Subscribe for weekly offers and new arrivals</p>
                    </div>
                    {subscribed ? (
                        <div className="flex items-center gap-2 bg-white/20 px-5 py-3 rounded-2xl">
                            <span className="text-white font-black text-sm">✓ You're subscribed!</span>
                        </div>
                    ) : (
                        <form onSubmit={handleSubscribe} className="flex gap-2 w-full sm:w-auto">
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="Your email address"
                                className="flex-1 sm:w-64 px-4 py-2.5 rounded-xl bg-white/20 backdrop-blur text-white placeholder:text-orange-100 border border-white/30 focus:outline-none focus:border-white text-sm"
                            />
                            <button type="submit"
                                className="px-5 py-2.5 bg-white text-orange-500 font-black rounded-xl text-sm hover:bg-orange-50 transition-colors flex-shrink-0">
                                Subscribe
                            </button>
                        </form>
                    )}
                </div>
            </div>

            {/* ── Main footer ── */}
            <div className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                {/* Brand */}
                <div className="lg:col-span-1">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center text-white font-black text-lg">
                            🛒
                        </div>
                        <span className="text-xl font-black text-white">FreshMart</span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-5">
                        Bangladesh's freshest online grocery marketplace. Farm-direct produce delivered to your door.
                    </p>
                    {/* Social icons */}
                    <div className="flex gap-3">
                        {['f', 'in', 'tw', 'yt'].map(s => (
                            <div key={s}
                                className="w-9 h-9 rounded-xl bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-orange-500 hover:text-white transition-all cursor-pointer text-xs font-black">
                                {s}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-black text-white mb-5 text-sm uppercase tracking-widest">Shop</h3>
                    <ul className="space-y-3">
                        {['Fresh Vegetables', 'Fruits', 'Dairy & Eggs', 'Beverages', 'Snacks & Dry Foods', 'Personal Care', 'New Arrivals'].map(link => (
                            <li key={link}>
                                <a href="#" className="text-gray-400 text-sm hover:text-orange-400 transition-colors">
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h3 className="font-black text-white mb-5 text-sm uppercase tracking-widest">Company</h3>
                    <ul className="space-y-3">
                        {['About Us', 'Our Vendors', 'Careers', 'Press', 'Blog', 'Partner With Us', 'Become a Vendor'].map(link => (
                            <li key={link}>
                                <a href="#" className="text-gray-400 text-sm hover:text-orange-400 transition-colors">
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Support + Contact */}
                <div>
                    <h3 className="font-black text-white mb-5 text-sm uppercase tracking-widest">Support</h3>
                    <ul className="space-y-3 mb-7">
                        {['Help Center', 'Track My Order', 'Returns & Refunds', 'Privacy Policy', 'Terms of Service'].map(link => (
                            <li key={link}>
                                <a href="#" className="text-gray-400 text-sm hover:text-orange-400 transition-colors">
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Contact info */}
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <span className="text-orange-400">📞</span>
                            <span>+880 1700-000000</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <span className="text-orange-400">✉️</span>
                            <span>support@freshmart.com.bd</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <span className="text-orange-400">📍</span>
                            <span>Dhaka, Bangladesh</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── App badges + payment ── */}
            <div className="border-t border-gray-800 px-4 py-6">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">

                    {/* App download */}
                    <div className="flex items-center gap-3">
                        <p className="text-gray-500 text-xs font-bold">Download App:</p>
                        {['App Store', 'Google Play'].map(s => (
                            <div key={s}
                                className="flex items-center gap-1.5 bg-gray-800 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors">
                                <span className="text-xs">{s === 'App Store' ? '🍎' : '🤖'}</span>
                                <span className="text-xs font-bold text-gray-300">{s}</span>
                            </div>
                        ))}
                    </div>

                    {/* Payment methods */}
                    <div className="flex items-center gap-2">
                        <p className="text-gray-500 text-xs font-bold mr-1">We accept:</p>
                        {['bKash', 'Nagad', 'Visa', 'MasterCard', 'COD'].map(p => (
                            <span key={p}
                                className="text-xs font-black bg-gray-800 text-gray-300 px-2.5 py-1 rounded-lg">
                                {p}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Bottom bar ── */}
            <div className="border-t border-gray-800 px-4 py-4">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-gray-600 text-xs">
                        © {new Date().getFullYear()} FreshMart. All rights reserved.
                    </p>
                    <p className="text-gray-600 text-xs">
                        Made with 🧡 in Bangladesh
                    </p>
                </div>
            </div>
        </footer>
    );
}