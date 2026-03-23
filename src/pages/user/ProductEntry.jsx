import { useState, useEffect, useRef } from 'react';
import {
    PlusOutlined, DeleteOutlined, LoadingOutlined,
    InboxOutlined, TagOutlined, CheckCircleOutlined
} from '@ant-design/icons';
import axios from 'axios';

/* ─── tiny reusable label+field wrapper ─── */
const Field = ({ label, required, hint, children }) => (
    <div className="space-y-1.5">
        <label className="text-sm font-bold text-gray-700">
            {label} {required && <span className="text-rose-500">*</span>}
        </label>
        {children}
        {hint && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
);

const inputCls = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/10 transition-all";
const selectCls = `${inputCls} cursor-pointer`;

const UNITS = ['kg', 'gram', 'liter', 'ml', 'pcs', 'packet', 'box', 'dozen'];

const EMPTY_FORM = {
    name:          '',
    description:   '',
    price:         '',
    discountPrice: '',
    unit:          '',
    weightVolume:  '',
    category:      '',
    subCategory:   '',
    brand:         '',
    stock:         '',
    isPerishable:  false,
    shelfLife:     '',
    tags:          [],
    images:        [],
    isActive:      true,
};

export default function ProductEntry() {
    const [form,         setForm]         = useState(EMPTY_FORM);
    const [tagInput,     setTagInput]     = useState('');
    const [categories,   setCategories]   = useState([]);
    const [subCategories,setSubCategories]= useState([]);
    const [brands,       setBrands]       = useState([]);
    const [uploading,    setUploading]    = useState(false);
    const [saving,       setSaving]       = useState(false);
    const [toast,        setToast]        = useState({ msg: '', type: '' });
    const [errors,       setErrors]       = useState({});
    const fileRef = useRef(null);

    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    /* ── fetch dropdowns on mount ── */
    useEffect(() => {
        axios.get('http://localhost:3000/product/categories/all')
            .then(r => setCategories(r.data?.data || []))
            .catch(() => {});
        axios.get('http://localhost:3000/product/brands/all')
            .then(r => setBrands(r.data?.data || []))
            .catch(() => {});
    }, []);

    /* ── fetch subcategories when category changes ── */
    useEffect(() => {
        if (!form.category) { setSubCategories([]); return; }
        axios.get(`http://localhost:3000/product/sub-categories/${form.category}`)
            .then(r => setSubCategories(r.data?.data || []))
            .catch(() => setSubCategories([]));
            
    }, [form.category]);

    const set = (k, v) => {
        setForm(p => ({ ...p, [k]: v }));
        setErrors(p => ({ ...p, [k]: '' })); // clear field error on change
    };

    /* ── toast helper ── */
    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast({ msg: '', type: '' }), 3500);
    };

    /* ── tag management ── */
    const addTag = () => {
        const t = tagInput.trim().toLowerCase();
        if (!t || form.tags.includes(t)) return;
        set('tags', [...form.tags, t]);
        setTagInput('');
    };
    const removeTag = (t) => set('tags', form.tags.filter(x => x !== t));
    const onTagKeyDown = (e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } };

    /* ── image upload to imgbb ── */
    const handleImageUpload = async (e) => {
        const files = Array.from(e.target.files);
        if (!files.length) return;
        setUploading(true);
        try {
            const uploaded = await Promise.all(files.map(async (file) => {
                const fd = new FormData();
                fd.append('image', file);
                const res = await fetch(
                    `https://api.imgbb.com/1/upload?key=f9356869104abe017b408d47869a8755`,
                    { method: 'POST', body: fd }
                );
                const data = await res.json();
                return data.success ? data.data.url : null;
            }));
            const valid = uploaded.filter(Boolean);
            set('images', [...form.images, ...valid]);
        } catch {
            showToast('Image upload failed', 'error');
        } finally {
            setUploading(false);
            fileRef.current.value = '';
        }
    };

    const removeImage = (url) => set('images', form.images.filter(i => i !== url));

    /* ── validation ── */
    const validate = () => {
        const e = {};
        if (!form.name.trim())    e.name        = 'Product name is required';
        if (!form.description.trim()) e.description = 'Description is required';
        if (!form.price)          e.price        = 'Price is required';
        if (Number(form.price) <= 0) e.price     = 'Price must be greater than 0';
        if (form.discountPrice && Number(form.discountPrice) >= Number(form.price))
            e.discountPrice = 'Discount price must be less than original price';
        if (!form.unit)           e.unit         = 'Unit is required';
        if (!form.category)       e.category     = 'Category is required';
        if (!form.subCategory)    e.subCategory  = 'Sub-category is required';
        if (form.stock === '')    e.stock        = 'Stock is required';
        if (Number(form.stock) < 0) e.stock      = 'Stock cannot be negative';
        if (form.isPerishable && !form.shelfLife.trim())
            e.shelfLife = 'Shelf life is required for perishable products';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    /* ── submit ── */
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setSaving(true);
        try {
            const payload = {
                ...form,
                price:         Number(form.price),
                discountPrice: form.discountPrice ? Number(form.discountPrice) : 0,
                stock:         Number(form.stock),
                weightVolume:  form.weightVolume || undefined,
                brand:         form.brand || undefined,
                shelfLife:     form.shelfLife || undefined,
            };
            console.log(payload);
            await axios.post('http://localhost:3000/product/create', payload,{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            showToast('Product created successfully! 🎉');
            setForm(EMPTY_FORM);
            setSubCategories([]);
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to create product', 'error');
        } finally {
            setSaving(false);
        }
    };

    const err = (k) => errors[k]
        ? <p className="text-xs text-rose-500 mt-1">{errors[k]}</p>
        : null;

    return (
        <div className="max-w-4xl mx-auto py-10 px-4 pb-20">

            {/* Toast */}
            {toast.msg && (
                <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-2xl text-white text-sm font-bold shadow-2xl transition-all
                    ${toast.type === 'error' ? 'bg-rose-500' : 'bg-green-500'}`}>
                    <CheckCircleOutlined />
                    {toast.msg}
                </div>
            )}

            {/* Page header */}
            <div className="mb-8">
                <p className="text-xs font-black text-orange-500 uppercase tracking-widest mb-1">— Vendor Dashboard</p>
                <h1 className="text-3xl font-black text-gray-800">Add New Product</h1>
                <p className="text-gray-400 mt-1 text-sm">Fill in the details below to list a new product in your shop.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* ══ BASIC INFO ══ */}
                <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
                    <h2 className="font-black text-gray-700 text-base border-b border-gray-100 pb-3">
                        Basic Information
                    </h2>

                    <Field label="Product Name" required>
                        <input type="text" value={form.name}
                            onChange={e => set('name', e.target.value)}
                            placeholder="e.g. Fresh Organic Tomatoes"
                            className={inputCls} />
                        {err('name')}
                    </Field>

                    <Field label="Description" required>
                        <textarea rows={4} value={form.description}
                            onChange={e => set('description', e.target.value)}
                            placeholder="Describe your product — freshness, source, usage..."
                            className={`${inputCls} resize-none`} />
                        {err('description')}
                    </Field>

                    {/* Tags */}
                    <Field label="Tags" hint="Press Enter or click Add to insert a tag">
                        <div className="flex gap-2">
                            <input type="text" value={tagInput}
                                onChange={e => setTagInput(e.target.value)}
                                onKeyDown={onTagKeyDown}
                                placeholder="e.g. organic, fresh, local"
                                className={inputCls} />
                            <button type="button" onClick={addTag}
                                className="px-4 py-2.5 bg-orange-500 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-all flex-shrink-0">
                                <PlusOutlined />
                            </button>
                        </div>
                        {form.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                                {form.tags.map(t => (
                                    <span key={t}
                                        className="flex items-center gap-1 px-3 py-1 bg-orange-50 text-orange-600 text-xs font-bold rounded-lg border border-orange-100">
                                        <TagOutlined className="text-xs" />{t}
                                        <button type="button" onClick={() => removeTag(t)}
                                            className="ml-1 text-orange-300 hover:text-rose-500 transition-colors">×</button>
                                    </span>
                                ))}
                            </div>
                        )}
                    </Field>
                </section>

                {/* ══ PRICING & STOCK ══ */}
                <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
                    <h2 className="font-black text-gray-700 text-base border-b border-gray-100 pb-3">
                        Pricing & Stock
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Price (৳)" required>
                            <input type="number" min="0" step="0.01" value={form.price}
                                onChange={e => set('price', e.target.value)}
                                placeholder="0.00"
                                className={inputCls} />
                            {err('price')}
                        </Field>

                        <Field label="Discount Price (৳)" hint="Leave empty if no discount">
                            <input type="number" min="0" step="0.01" value={form.discountPrice}
                                onChange={e => set('discountPrice', e.target.value)}
                                placeholder="0.00"
                                className={inputCls} />
                            {err('discountPrice')}
                        </Field>

                        <Field label="Stock Quantity" required>
                            <input type="number" min="0" value={form.stock}
                                onChange={e => set('stock', e.target.value)}
                                placeholder="0"
                                className={inputCls} />
                            {err('stock')}
                        </Field>

                        <Field label="Unit" required>
                            <select value={form.unit} onChange={e => set('unit', e.target.value)}
                                className={selectCls}>
                                <option value="">Select unit</option>
                                {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                            </select>
                            {err('unit')}
                        </Field>

                        <Field label="Weight / Volume" hint="e.g. 500, 1.5 (number only — unit selected above)">
                            <input type="number" min="0" step="0.01" value={form.weightVolume}
                                onChange={e => set('weightVolume', e.target.value)}
                                placeholder="e.g. 500"
                                className={inputCls} />
                        </Field>
                    </div>
                </section>

                {/* ══ CATEGORY & BRAND ══ */}
                <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
                    <h2 className="font-black text-gray-700 text-base border-b border-gray-100 pb-3">
                        Category & Brand
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Category" required>
                            <select value={form.category}
                                onChange={e => { set('category', e.target.value); set('subCategory', ''); }}
                                className={selectCls}>
                                <option value="">Select category</option>
                                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                            </select>
                            {err('category')}
                        </Field>

                        <Field label="Sub-Category" required>
                            <select value={form.subCategory} onChange={e => set('subCategory', e.target.value)}
                                disabled={!form.category}
                                className={`${selectCls} disabled:opacity-50 disabled:cursor-not-allowed`}>
                                <option value="">
                                    {form.category ? 'Select sub-category' : 'Select a category first'}
                                </option>
                                {subCategories.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                            </select>
                            {err('subCategory')}
                        </Field>

                        <Field label="Brand" hint="Optional">
                            <select value={form.brand} onChange={e => set('brand', e.target.value)}
                                className={selectCls}>
                                <option value="">No brand / generic</option>
                                {brands.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                            </select>
                        </Field>
                    </div>
                </section>

                {/* ══ PERISHABLE ══ */}
                <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
                    <h2 className="font-black text-gray-700 text-base border-b border-gray-100 pb-3">
                        Perishability
                    </h2>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                        <div>
                            <p className="font-bold text-gray-700 text-sm">Perishable Product</p>
                            <p className="text-xs text-gray-400 mt-0.5">Does this product expire or go bad?</p>
                        </div>
                        <button type="button"
                            onClick={() => set('isPerishable', !form.isPerishable)}
                            className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0
                                ${form.isPerishable ? 'bg-orange-500' : 'bg-gray-200'}`}>
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all
                                ${form.isPerishable ? 'left-6' : 'left-1'}`} />
                        </button>
                    </div>

                    {form.isPerishable && (
                        <Field label="Shelf Life" required hint='e.g. "3 days", "2 weeks", "1 month"'>
                            <input type="text" value={form.shelfLife}
                                onChange={e => set('shelfLife', e.target.value)}
                                placeholder="e.g. 7 days"
                                className={inputCls} />
                            {err('shelfLife')}
                        </Field>
                    )}
                </section>

                {/* ══ IMAGES ══ */}
                <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
                    <h2 className="font-black text-gray-700 text-base border-b border-gray-100 pb-3">
                        Product Images
                    </h2>

                    {/* Upload zone */}
                    <button type="button" onClick={() => fileRef.current?.click()}
                        className="w-full border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center gap-2 text-gray-400 hover:border-orange-400 hover:text-orange-400 transition-all">
                        {uploading
                            ? <LoadingOutlined className="text-2xl animate-spin" />
                            : <InboxOutlined className="text-3xl" />
                        }
                        <p className="text-sm font-bold">
                            {uploading ? 'Uploading...' : 'Click to upload images'}
                        </p>
                        <p className="text-xs">JPG, PNG, WEBP — max 5MB each</p>
                    </button>
                    <input ref={fileRef} type="file" multiple accept="image/*"
                        className="hidden" onChange={handleImageUpload} />

                    {/* Image previews */}
                    {form.images.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                            {form.images.map((url, i) => (
                                <div key={url} className="relative group aspect-square rounded-xl overflow-hidden border border-gray-100">
                                    <img src={url} alt={`img-${i}`} className="w-full h-full object-cover" />
                                    {i === 0 && (
                                        <span className="absolute top-1 left-1 text-xs bg-orange-500 text-white px-1.5 py-0.5 rounded-lg font-bold">
                                            Cover
                                        </span>
                                    )}
                                    <button type="button" onClick={() => removeImage(url)}
                                        className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                                        <DeleteOutlined />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* ══ VISIBILITY ══ */}
                <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-bold text-gray-700">Publish Product</p>
                            <p className="text-xs text-gray-400 mt-0.5">
                                {form.isActive ? 'Visible to customers' : 'Hidden from customers'}
                            </p>
                        </div>
                        <button type="button"
                            onClick={() => set('isActive', !form.isActive)}
                            className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0
                                ${form.isActive ? 'bg-orange-500' : 'bg-gray-200'}`}>
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all
                                ${form.isActive ? 'left-6' : 'left-1'}`} />
                        </button>
                    </div>
                </section>

                {/* ══ SUBMIT ══ */}
                <div className="flex items-center justify-end gap-4 pt-2">
                    <button type="button" onClick={() => setForm(EMPTY_FORM)}
                        className="px-6 py-3 font-bold text-gray-400 hover:text-gray-600 transition-colors text-sm">
                        Reset Form
                    </button>
                    <button type="submit" disabled={saving || uploading}
                        className="px-10 py-3 bg-orange-500 text-white rounded-2xl font-black text-sm hover:bg-orange-600 hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2">
                        {saving ? <><LoadingOutlined /> Saving...</> : '+ Add Product'}
                    </button>
                </div>

            </form>
        </div>
    );
}