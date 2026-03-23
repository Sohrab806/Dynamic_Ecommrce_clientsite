import { useState, useEffect, useRef } from 'react';
import {
    PlusOutlined, EditOutlined, DeleteOutlined,
    LoadingOutlined, CheckOutlined, CloseOutlined,
    AppstoreOutlined, BarsOutlined, InboxOutlined
} from '@ant-design/icons';
import axios from 'axios';

const API      = 'http://localhost:3000/product';
const inputCls = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/10 transition-all";

/* ── default form shapes ── */
const CAT_DEFAULTS = { name: '', isActive: true, image: '', saving: false, uploading: false };
const SUB_DEFAULTS = { name: '', category: '', isActive: true, saving: false };

/* ────────────────────────────────────
   TOAST
──────────────────────────────────── */
const Toast = ({ toast }) => {
    if (!toast.msg) return null;
    return (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-2xl text-white text-sm font-bold shadow-2xl
            ${toast.type === 'error' ? 'bg-rose-500' : 'bg-green-500'}`}>
            {toast.type === 'error' ? <CloseOutlined /> : <CheckOutlined />}
            {toast.msg}
        </div>
    );
};

/* ────────────────────────────────────
   TOGGLE
──────────────────────────────────── */
const Toggle = ({ value, onChange }) => (
    <button type="button" onClick={() => onChange(!value)}
        className={`w-10 h-5 rounded-full transition-colors relative flex-shrink-0 ${value ? 'bg-orange-500' : 'bg-gray-200'}`}>
        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${value ? 'left-5' : 'left-0.5'}`} />
    </button>
);

/* ────────────────────────────────────
   CATEGORY ROW — inline edit
   grouped: { name, isActive, image, saving, uploading }
──────────────────────────────────── */
const CategoryRow = ({ cat, onUpdate, onDelete, token }) => {
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({
        name:      cat.name,
        isActive:  cat.isActive,
        image:     cat.image || '',
        saving:    false,
        uploading: false,
    });
    const fileRef = useRef(null);
    const headers = { Authorization: `Bearer ${token}` };

    // update single key in form
    const set = (key, val) => setForm(p => ({ ...p, [key]: val }));

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        set('uploading', true);
        try {
            const fd = new FormData();
            fd.append('image', file);
            const res  = await fetch(
                `https://api.imgbb.com/1/upload?key=f9356869104abe017b408d47869a8755`,
                { method: 'POST', body: fd }
            );
            const data = await res.json();
            if (data.success) set('image', data.data.url);
        } finally {
            set('uploading', false);
        }
    };

    const save = async () => {
        if (!form.name.trim()) return;
        set('saving', true);
        console.log(form);
        try {
            const res = await axios.put(`${API}/categories/update/${cat._id}`,
                { name: form.name, isActive: form.isActive, image: form.image },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }      );
            onUpdate(res.data.data);
            setEditing(false);
        } catch {
        } finally {
            set('saving', false);
        }
    };

    const cancel = () => {
        setForm({ name: cat.name, isActive: cat.isActive, image: cat.image || '', saving: false, uploading: false });
        setEditing(false);
    };

    return (
        <div className={`flex items-center gap-3 p-3 rounded-2xl border transition-all
            ${editing ? 'border-orange-300 bg-orange-50/30' : 'border-gray-100 bg-white hover:border-gray-200'}`}>

            {/* Image */}
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-orange-50 flex-shrink-0 flex items-center justify-center">
                {editing ? (
                    <button type="button" onClick={() => fileRef.current?.click()}
                        className="w-full h-full flex items-center justify-center text-orange-300 hover:text-orange-500 transition-colors">
                        {form.uploading ? <LoadingOutlined /> : form.image
                            ? <img src={form.image} className="w-full h-full object-cover" alt="" />
                            : <InboxOutlined />
                        }
                    </button>
                ) : form.image
                    ? <img src={form.image} className="w-full h-full object-cover" alt={cat.name} />
                    : <AppstoreOutlined className="text-orange-300" />
                }
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </div>

            {/* Name */}
            <div className="flex-1 min-w-0">
                {editing
                    ? <input autoFocus value={form.name}
                        onChange={e => set('name', e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && save()}
                        className="w-full px-3 py-1.5 bg-white border border-orange-300 rounded-lg text-sm focus:outline-none" />
                    : <p className="font-bold text-gray-700 text-sm truncate">{cat.name}</p>
                }
                <p className="text-xs text-gray-400 mt-0.5">/{cat.slug}</p>
            </div>

            {editing && (
                <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{form.isActive ? 'Active' : 'Hidden'}</span>
                    <Toggle value={form.isActive} onChange={v => set('isActive', v)} />
                </div>
            )}

            {!editing && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded-lg flex-shrink-0
                    ${cat.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                    {cat.isActive ? 'Active' : 'Hidden'}
                </span>
            )}

            <div className="flex gap-1.5 flex-shrink-0">
                {editing ? (
                    <>
                        <button onClick={save} disabled={form.saving}
                            className="w-8 h-8 bg-green-500 text-white rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors text-xs">
                            {form.saving ? <LoadingOutlined /> : <CheckOutlined />}
                        </button>
                        <button onClick={cancel}
                            className="w-8 h-8 bg-gray-100 text-gray-500 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors text-xs">
                            <CloseOutlined />
                        </button>
                    </>
                ) : (
                    <>
                        <button onClick={() => setEditing(true)}
                            className="w-8 h-8 bg-orange-50 text-orange-400 rounded-lg flex items-center justify-center hover:bg-orange-100 transition-colors text-xs">
                            <EditOutlined />
                        </button>
                        <button onClick={() => onDelete(cat._id)}
                            className="w-8 h-8 bg-rose-50 text-rose-400 rounded-lg flex items-center justify-center hover:bg-rose-100 transition-colors text-xs">
                            <DeleteOutlined />
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

/* ────────────────────────────────────
   SUBCATEGORY ROW — inline edit
   grouped: { name, category, isActive, saving }
──────────────────────────────────── */
const SubCategoryRow = ({ sub, categories, onUpdate, onDelete, token }) => {
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({
        name:     sub.name,
        category: sub.category?._id || sub.category,
        isActive: sub.isActive,
        saving:   false,
    });
    const headers = { Authorization: `Bearer ${token}` };

    const set = (key, val) => setForm(p => ({ ...p, [key]: val }));

    const save = async () => {
        if (!form.name.trim() || !form.category) return;
        set('saving', true);
        try {
            const res = await axios.put(`${API}/subcategories/${sub._id}`,
                { name: form.name, category: form.category, isActive: form.isActive },
                { headers }
            );
            onUpdate(res.data.data);
            setEditing(false);
        } catch {
        } finally {
            set('saving', false);
        }
    };

    const cancel = () => {
        setForm({ name: sub.name, category: sub.category?._id || sub.category, isActive: sub.isActive, saving: false });
        setEditing(false);
    };

    const parentName = categories.find(c => c._id === (sub.category?._id || sub.category))?.name || '—';

    return (
        <div className={`flex items-center gap-3 p-3 rounded-2xl border transition-all
            ${editing ? 'border-orange-300 bg-orange-50/30' : 'border-gray-100 bg-white hover:border-gray-200'}`}>

            <div className="w-10 h-10 rounded-xl bg-amber-50 flex-shrink-0 flex items-center justify-center">
                <BarsOutlined className="text-amber-300" />
            </div>

            <div className="flex-1 min-w-0 space-y-1">
                {editing ? (
                    <>
                        <input autoFocus value={form.name}
                            onChange={e => set('name', e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && save()}
                            className="w-full px-3 py-1.5 bg-white border border-orange-300 rounded-lg text-sm focus:outline-none" />
                        <select value={form.category} onChange={e => set('category', e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-orange-200 rounded-lg text-xs focus:outline-none">
                            <option value="">Select parent category</option>
                            {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                        </select>
                    </>
                ) : (
                    <>
                        <p className="font-bold text-gray-700 text-sm truncate">{sub.name}</p>
                        <p className="text-xs text-gray-400">
                            under <span className="text-orange-400 font-bold">{parentName}</span> · /{sub.slug}
                        </p>
                    </>
                )}
            </div>

            {editing && (
                <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{form.isActive ? 'Active' : 'Hidden'}</span>
                    <Toggle value={form.isActive} onChange={v => set('isActive', v)} />
                </div>
            )}

            {!editing && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded-lg flex-shrink-0
                    ${sub.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                    {sub.isActive ? 'Active' : 'Hidden'}
                </span>
            )}

            <div className="flex gap-1.5 flex-shrink-0">
                {editing ? (
                    <>
                        <button onClick={save} disabled={form.saving}
                            className="w-8 h-8 bg-green-500 text-white rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors text-xs">
                            {form.saving ? <LoadingOutlined /> : <CheckOutlined />}
                        </button>
                        <button onClick={cancel}
                            className="w-8 h-8 bg-gray-100 text-gray-500 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors text-xs">
                            <CloseOutlined />
                        </button>
                    </>
                ) : (
                    <>
                        <button onClick={() => setEditing(true)}
                            className="w-8 h-8 bg-orange-50 text-orange-400 rounded-lg flex items-center justify-center hover:bg-orange-100 transition-colors text-xs">
                            <EditOutlined />
                        </button>
                        <button onClick={() => onDelete(sub._id)}
                            className="w-8 h-8 bg-rose-50 text-rose-400 rounded-lg flex items-center justify-center hover:bg-rose-100 transition-colors text-xs">
                            <DeleteOutlined />
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

/* ════════════════════════════════════
   MAIN PAGE
   State summary:
   - categories / subCategories   → list data (separate — independent)
   - loadingCats / loadingSubs    → loading flags (separate — independent)
   - toast                        → UI state (separate — independent)
   - catForm                      → grouped: name, isActive, image, saving, uploading
   - subForm                      → grouped: name, category, isActive, saving
════════════════════════════════════ */
export default function CategoriesPage() {
    const token   = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    /* ── list data & UI state — kept separate (unrelated concerns) ── */
    const [categories,    setCategories]    = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [loadingCats,   setLoadingCats]   = useState(true);
    const [loadingSubs,   setLoadingSubs]   = useState(true);
    const [toast,         setToast]         = useState({ msg: '', type: '' });

    /* ── grouped form state ── */
    const [catForm, setCatForm] = useState(CAT_DEFAULTS);
    const [subForm, setSubForm] = useState(SUB_DEFAULTS);

    const catFileRef = useRef(null);

    /* helpers — update one key without touching the rest */
    const setCat = (key, val) => setCatForm(p => ({ ...p, [key]: val }));
    const setSub = (key, val) => setSubForm(p => ({ ...p, [key]: val }));

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast({ msg: '', type: '' }), 3000);
    };

    /* ── fetch on mount ── */
    useEffect(() => {
        axios.get(`${API}/categories/all` )
            .then(r => setCategories(r.data?.data || []))
            .finally(() => setLoadingCats(false));
        axios.get(`${API}/sub-categories/all`)
            .then(r => setSubCategories(r.data?.data || []))
            .finally(() => setLoadingSubs(false));
    }, []);

    /* ── category image upload ── */
    const handleCatImage = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setCat('uploading', true);
        try {
            const fd = new FormData();
            fd.append('image', file);
            const res  = await fetch(
                `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_KEY}`,
                { method: 'POST', body: fd }
            );
            const data = await res.json();
            if (data.success) setCat('image', data.data.url);
        } finally {
            setCat('uploading', false);
            catFileRef.current.value = '';
        }
    };

    /* ── add category ── */
    const addCategory = async (e) => {
        e.preventDefault();
        if (!catForm.name.trim()) return;
        setCat('saving', true);
        try {
            const res = await axios.post(`${API}/categories/create`,
                { name: catForm.name, isActive: catForm.isActive, image: catForm.image || undefined },
                { headers }
            );
            setCategories(p => [res.data.data, ...p]);
            setCatForm(CAT_DEFAULTS); // ← reset entire form in one line
            showToast(`"${res.data.data.name}" category added!`);
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to add category', 'error');
            setCat('saving', false);
        }
    };

    /* ── add subcategory ── */
    const addSubCategory = async (e) => {
        e.preventDefault();
        if (!subForm.name.trim() || !subForm.category) return;
        setSub('saving', true);
        try {
            const res = await axios.post(`${API}/sub-categories/create`,
                { name: subForm.name, category: subForm.category, isActive: subForm.isActive },
                { headers }
            );
            setSubCategories(p => [res.data.data, ...p]);
            setSubForm(SUB_DEFAULTS); // ← reset entire form in one line
            showToast(`"${res.data.data.name}" sub-category added!`);
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to add sub-category', 'error');
            setSub('saving', false);
        }
    };

    const updateCategory    = (u) => setCategories(p => p.map(c => c._id === u._id ? u : c));
    const updateSubCategory = (u) => setSubCategories(p => p.map(s => s._id === u._id ? u : s));

    const deleteCategory = async (id) => {
        if (!confirm('Delete this category? Sub-categories under it may be affected.')) return;
        try {
            await axios.delete(`${API}/categories/${id}`, { headers });
            setCategories(p => p.filter(c => c._id !== id));
            showToast('Category deleted');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to delete', 'error');
        }
    };

    const deleteSubCategory = async (id) => {
        if (!confirm('Delete this sub-category?')) return;
        try {
            await axios.delete(`${API}/sub-categories/${id}`, { headers });
            setSubCategories(p => p.filter(s => s._id !== id));
            showToast('Sub-category deleted');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to delete', 'error');
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-10 px-4 pb-20">
            <Toast toast={toast} />

            <div className="mb-8">
                <p className="text-xs font-black text-orange-500 uppercase tracking-widest mb-1">— Admin Panel</p>
                <h1 className="text-3xl font-black text-gray-800">Categories</h1>
                <p className="text-gray-400 mt-1 text-sm">Manage product categories and sub-categories.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* ══ CATEGORIES ══ */}
                <div className="space-y-5">
                    <h2 className="font-black text-gray-700 text-lg flex items-center gap-2">
                        <AppstoreOutlined className="text-orange-500" /> Categories
                        <span className="ml-auto text-sm font-bold text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-lg">
                            {categories.length}
                        </span>
                    </h2>

                    <form onSubmit={addCategory}
                        className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4">
                        <p className="text-sm font-black text-gray-600">Add New Category</p>

                        <div className="flex items-center gap-3">
                            <button type="button" onClick={() => catFileRef.current?.click()}
                                className="w-14 h-14 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-300 hover:border-orange-400 hover:text-orange-400 transition-all flex-shrink-0 overflow-hidden">
                                {catForm.uploading
                                    ? <LoadingOutlined />
                                    : catForm.image
                                        ? <img src={catForm.image} className="w-full h-full object-cover" alt="" />
                                        : <InboxOutlined />
                                }
                            </button>
                            <input ref={catFileRef} type="file" accept="image/*"
                                className="hidden" onChange={handleCatImage} />
                            <input type="text" value={catForm.name}
                                onChange={e => setCat('name', e.target.value)}
                                placeholder="Category name e.g. Fruits & Vegetables"
                                className={inputCls} required />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Toggle value={catForm.isActive} onChange={v => setCat('isActive', v)} />
                                <span>{catForm.isActive ? 'Active' : 'Hidden'}</span>
                            </div>
                            <button type="submit" disabled={catForm.saving || !catForm.name.trim()}
                                className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 text-white rounded-xl font-bold text-sm hover:bg-orange-600 transition-all disabled:opacity-50">
                                {catForm.saving ? <LoadingOutlined /> : <PlusOutlined />}
                                Add Category
                            </button>
                        </div>
                    </form>

                    <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
                        {loadingCats
                            ? Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="h-16 bg-gray-100 rounded-2xl animate-pulse" />
                            ))
                            : categories.length === 0
                                ? <div className="text-center py-12 text-gray-300">
                                    <AppstoreOutlined className="text-4xl mb-2" />
                                    <p className="text-sm">No categories yet</p>
                                  </div>
                                : categories.map(cat => (
                                    <CategoryRow key={cat._id} cat={cat}
                                        onUpdate={updateCategory}
                                        onDelete={deleteCategory}
                                        token={token} />
                                ))
                        }
                    </div>
                </div>

                {/* ══ SUB-CATEGORIES ══ */}
                <div className="space-y-5">
                    <h2 className="font-black text-gray-700 text-lg flex items-center gap-2">
                        <BarsOutlined className="text-amber-500" /> Sub-Categories
                        <span className="ml-auto text-sm font-bold text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-lg">
                            {subCategories.length}
                        </span>
                    </h2>

                    <form onSubmit={addSubCategory}
                        className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm space-y-4">
                        <p className="text-sm font-black text-gray-600">Add New Sub-Category</p>

                        <input type="text" value={subForm.name}
                            onChange={e => setSub('name', e.target.value)}
                            placeholder="Sub-category name e.g. Leafy Greens"
                            className={inputCls} required />

                        <select value={subForm.category} onChange={e => setSub('category', e.target.value)}
                            className={inputCls} required>
                            <option value="">Select parent category</option>
                            {categories.filter(c => c.isActive).map(c => (
                                <option key={c._id} value={c._id}>{c.name}</option>
                            ))}
                        </select>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Toggle value={subForm.isActive} onChange={v => setSub('isActive', v)} />
                                <span>{subForm.isActive ? 'Active' : 'Hidden'}</span>
                            </div>
                            <button type="submit" disabled={subForm.saving || !subForm.name.trim() || !subForm.category}
                                className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-all disabled:opacity-50">
                                {subForm.saving ? <LoadingOutlined /> : <PlusOutlined />}
                                Add Sub-Category
                            </button>
                        </div>
                    </form>

                    <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
                        {loadingSubs
                            ? Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="h-16 bg-gray-100 rounded-2xl animate-pulse" />
                            ))
                            : subCategories.length === 0
                                ? <div className="text-center py-12 text-gray-300">
                                    <BarsOutlined className="text-4xl mb-2" />
                                    <p className="text-sm">No sub-categories yet</p>
                                  </div>
                                : subCategories.map(sub => (
                                    <SubCategoryRow key={sub._id} sub={sub}
                                        categories={categories}
                                        onUpdate={updateSubCategory}
                                        onDelete={deleteSubCategory}
                                        token={token} />
                                ))
                        }
                    </div>
                </div>

            </div>
        </div>
    );
}