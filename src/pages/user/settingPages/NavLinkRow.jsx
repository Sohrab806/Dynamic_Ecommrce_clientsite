import { useState,useEffect } from "react";
import { DragOutlined, CloseOutlined } from "@ant-design/icons";
import Toggle from "./Toggle";
export default function NavLinkRow({ link, index, onChange, onRemove }) {
    
    const [editing, setEditing] = useState(false);

    return (
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-transparent hover:border-orange-200 transition-all group">
            <div className="text-gray-300 cursor-grab">
                <DragOutlined />
                <input
                    type="number"
                    min={0}
                    value={link.order}
                    onChange={e => onChange(index, 'order', Number(e.target.value))}
                    className="w-8 text-center text-xs font-bold text-gray-400 bg-transparent border border-gray-200 rounded-lg outline-none focus:border-orange-400"
                />
            </div>
            <div className="sm:flex-1 sm:grid sm:grid-cols-2 gap-2">
                <input
                    placeholder="Label  e.g. Home"
                    value={link.label}
                    onChange={e => onChange(index, 'label', e.target.value)}
                    className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium text-gray-700 outline-none focus:border-orange-400 transition-colors"
                />
                <input
                    placeholder="URL  e.g. /shop"
                    value={link.href}
                    onChange={e => onChange(index, 'href', e.target.value)}
                    className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm font-mono text-gray-600 outline-none focus:border-orange-400 transition-colors"
                />
            </div>
            <Toggle enabled={link.isActive} setEnabled={v => onChange(index, 'isActive', v)} />
            <button
                onClick={() => onRemove(index)}
                className="opacity-0 group-hover:opacity-100 w-7 h-7 flex items-center justify-center text-rose-400 hover:text-rose-600 transition-all"
            >
                <CloseOutlined className="text-xs" />
            </button>
        </div>
    );
};