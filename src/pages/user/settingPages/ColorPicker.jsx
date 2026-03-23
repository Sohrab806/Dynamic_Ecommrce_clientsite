export default function ColorPicker({ label, value, onChange }) {
    return (
    <div className="flex flex-col gap-2">
        <label className="text-sm font-bold text-gray-600">{label}</label>
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-transparent hover:border-orange-200 transition-all">
            <div className="relative">
                <input
                    type="color"
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent p-0"
                />
            </div>
            <input
                type="text"
                value={value}
                onChange={e => onChange(e.target.value)}
                className="flex-1 bg-transparent text-sm font-mono font-bold text-gray-700 outline-none"
            />
        </div>
    </div>
    );
}