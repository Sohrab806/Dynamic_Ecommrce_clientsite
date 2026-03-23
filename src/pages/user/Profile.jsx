import { useState, useRef, useEffect } from 'react';
import {
    CameraOutlined, UserOutlined, MailOutlined, PhoneOutlined,
    LockOutlined, BellOutlined, GlobalOutlined, CheckCircleFilled,
    CloseCircleFilled, LoadingOutlined
} from '@ant-design/icons';
import { useContext } from 'react';
import { authContext } from '../../component/UserContext';
import axios from 'axios';

const Toggle = ({ enabled, onChange }) => (
    <button
        onClick={() => onChange(!enabled)}
        className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${enabled ? 'bg-orange-500' : 'bg-gray-200'}`}
    >
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${enabled ? 'left-6' : 'left-1'}`} />
    </button>
);

const Field = ({ label, icon, children, hint }) => (
    <div className="space-y-2">
        <label className="text-sm font-bold text-gray-600 ml-1">{label}</label>
        <div className="relative">
            {icon && <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>}
            {children}
        </div>
        {hint && <p className="text-xs text-gray-400 ml-1">{hint}</p>}
    </div>
);

export default function Profile() {
    const [data, setData] = useState(null);
    const { user, setUser } = useContext(authContext);
    const fileRef = useRef(null);

    /* ── state mirrors all editable schema fields ── */
    const [profile, setProfile] = useState({
        name:   user?.name  || '',
        phone:  user?.phone || '',
        avatar: data?.avatar || '',
        bio:    data?.bio   || '',
    });

    const [preferences, setPreferences] = useState({
        notifications: {
            orderUpdates: data?.preferences?.notifications?.orderUpdates ?? true,
            promotions:   data?.preferences?.notifications?.promotions   ?? false,
            newsletter:   data?.preferences?.notifications?.newsletter   ?? false,
        },
        language: data?.preferences?.language || 'en',
        currency: data?.preferences?.currency || 'BDT',
    });

    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword:     '',
        confirmPassword: ''
    });

    const [avatarPreview, setAvatarPreview] = useState(data?.avatar || '');
    const [avatarFile,    setAvatarFile]    = useState(null);
    const [saving,        setSaving]        = useState(false);
    const [savingPass,    setSavingPass]    = useState(false);
    const [toast,         setToast]         = useState({ msg: '', type: '' });

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast({ msg: '', type: '' }), 3000);
    };

    /* ── avatar local preview ── */
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(file));
    };

    const set = (k, v) => setProfile(p => ({ ...p, [k]: v }));

    const setNotif = (k, v) =>
        setPreferences(p => ({
            ...p,
            notifications: { ...p.notifications, [k]: v }
        }));

    /* ── save profile ── */
    const handleSaveProfile = async () => {
        setSaving(true);
        try {
            let avatarUrl = profile.avatar;

            // upload avatar to imgbb if a new file was selected
            if (avatarFile) {
                const formData = new FormData();
                formData.append('image', avatarFile);
                const imgRes = await fetch(
                    `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_KEY}`,
                    { method: 'POST', body: formData }
                );
                const imgData = await imgRes.json();
                if (imgData.success) {
                    avatarUrl = imgData.data.url;
                } else {
                    showToast('Image upload failed', 'error');
                    setSaving(false);
                    return;
                }
            }

            const res = await axios.put(
                'http://localhost:3000/api/user/profile',
                { ...profile, avatar: avatarUrl, preferences },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );

            // update context + localStorage so navbar etc reflects changes
            const updated = res.data.data;
            setUser(updated);
            localStorage.setItem('user', JSON.stringify(updated));
            showToast('Profile saved successfully!');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to save', 'error');
        } finally {
            setSaving(false);
        }
    };

    /* ── change password ── */
    const handleChangePassword = async () => {
        if (passwords.newPassword !== passwords.confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }
        if (passwords.newPassword.length < 6) {
            showToast('Password must be at least 6 characters', 'error');
            return;
        }
        setSavingPass(true);
        try {
            await axios.put(
                'http://localhost:3000/api/user/change-password',
                { currentPassword: passwords.currentPassword, newPassword: passwords.newPassword },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
            showToast('Password changed successfully!');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to change password', 'error');
        } finally {
            setSavingPass(false);
        }
    };
       useEffect(()=>{
    const fetchProfile = async () => {
        try {
            const response = await axios.get('http://localhost:3000/user/profile',{
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            setData(response.data);
            console.log(response.data);
        } catch (error) {
            console.error('Error fetching profile:', error);
        }
    };
    fetchProfile();
    
},[])
    const inputCls = "w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none";
    const inputNoCls = "w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none";

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">

            {/* Toast */}
            {toast.msg && (
                <div className={`fixed bottom-4 right-4 z-50 px-5 py-3 rounded-2xl text-white text-sm font-bold shadow-xl
                    ${toast.type === 'error' ? 'bg-rose-500' : 'bg-green-500'}`}>
                    {toast.msg}
                </div>
            )}

            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-800">Profile Settings</h1>
                <p className="text-gray-500 mt-1">Update your personal information and preferences.</p>
            </div>

            {/* ── Basic Info ── */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex flex-col md:flex-row gap-12">

                    {/* Avatar */}
                    <div className="flex flex-col items-center gap-4">
                        <div className="relative group">
                            <div className="w-40 h-40 rounded-3xl overflow-hidden border-4 border-gray-50 shadow-inner bg-gray-100">
                                {avatarPreview
                                    ? <img src={avatarPreview} className="w-full h-full object-cover" alt="Avatar" />
                                    : <div className="w-full h-full flex items-center justify-center text-4xl text-gray-300">
                                        {user?.name?.[0]?.toUpperCase() || '?'}
                                      </div>
                                }
                            </div>
                            <button
                                onClick={() => fileRef.current.click()}
                                className="absolute -bottom-2 -right-2 bg-white p-3 rounded-2xl shadow-xl text-orange-500 border border-orange-50 hover:bg-orange-500 hover:text-white transition-all"
                            >
                                <CameraOutlined className="text-xl" />
                            </button>
                            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                        </div>
                        <div className="text-center">
                            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Avatar</p>
                            <p className="text-xs text-gray-400 mt-1">JPG, PNG or GIF. Max 5MB.</p>
                        </div>

                        {/* Account info badges */}
                        <div className="space-y-2 w-full">
                            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-xl text-sm">
                                {data?.isEmailVerified
                                    ? <CheckCircleFilled className="text-green-500" />
                                    : <CloseCircleFilled className="text-rose-400" />
                                }
                                <span className="font-medium text-gray-600">
                                    {data?.isEmailVerified ? 'Email verified' : 'Email not verified'}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-xl text-sm">
                                <span className="text-xs font-bold px-2 py-0.5 bg-orange-100 text-orange-600 rounded-lg">
                                    {user?.role}
                                </span>
                                <span className="font-medium text-gray-500">Account type</span>
                            </div>
                            <div className="px-3 py-2 bg-gray-50 rounded-xl text-xs text-gray-400">
                                Joined {new Date(data?.data.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </div>
                            <div className="px-3 py-2 bg-gray-50 rounded-xl text-xs text-gray-400">
                                Last login: {user?.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'N/A'}
                            </div>
                        </div>
                    </div>

                    {/* Form fields */}
                    <div className="flex-1 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <Field label="Full Name" icon={<UserOutlined />}>
                                <input type="text" value={profile.name}
                                    onChange={e => set('name', e.target.value)}
                                    className={inputCls} placeholder="Your full name" />
                            </Field>

                            <Field label="Phone Number" icon={<PhoneOutlined />}>
                                <input type="text" value={profile.phone}
                                    onChange={e => set('phone', e.target.value)}
                                    className={inputCls} placeholder="+880 1X XX XXX XXX" />
                            </Field>

                            <Field
                                label="Email Address"
                                icon={<MailOutlined />}
                                hint="Email cannot be changed once verified."
                                className="md:col-span-2"
                            >
                                <input type="email" disabled value={user?.email}
                                    className="w-full pl-12 pr-4 py-3 bg-gray-200/50 border border-transparent rounded-2xl cursor-not-allowed text-gray-400 outline-none" />
                            </Field>

                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-gray-600 ml-1">Bio</label>
                                <textarea rows="3" value={profile.bio}
                                    onChange={e => set('bio', e.target.value)}
                                    placeholder="Tell us a little about yourself..."
                                    className={`${inputNoCls} resize-none`} />
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-4 pt-2">
                            <button onClick={() => setProfile({ name: user?.name || '', phone: user?.phone || '', avatar: user?.avatar || '', bio: '' })}
                                className="px-6 py-3 font-bold text-gray-400 hover:text-gray-600 transition-colors">
                                Cancel
                            </button>
                            <button onClick={handleSaveProfile} disabled={saving}
                                className="px-8 py-3 bg-black text-white rounded-2xl font-bold hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2">
                                {saving && <LoadingOutlined />} Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Preferences ── */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500">
                        <GlobalOutlined className="text-lg" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Preferences</h2>
                        <p className="text-sm text-gray-500">Language, currency and notification settings</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-600">Language</label>
                        <select value={preferences.language}
                            onChange={e => setPreferences(p => ({ ...p, language: e.target.value }))}
                            className={inputNoCls}>
                            <option value="en">English</option>
                            <option value="bn">বাংলা (Bengali)</option>
                            <option value="ar">Arabic</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-600">Currency</label>
                        <select value={preferences.currency}
                            onChange={e => setPreferences(p => ({ ...p, currency: e.target.value }))}
                            className={inputNoCls}>
                            <option value="BDT">BDT (৳)</option>
                            <option value="USD">USD ($)</option>
                            <option value="EUR">EUR (€)</option>
                        </select>
                    </div>
                </div>

                {/* Notification toggles */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                        <BellOutlined />
                    </div>
                    <h3 className="font-bold text-gray-700">Notifications</h3>
                </div>
                <div className="space-y-3">
                    {[
                        { key: 'orderUpdates', label: 'Order Updates',     desc: 'Status changes and delivery notifications' },
                        { key: 'promotions',   label: 'Promotions',        desc: 'Flash sales, discounts and offers' },
                        { key: 'newsletter',   label: 'Newsletter',        desc: 'Weekly digest of new products' },
                    ].map(item => (
                        <div key={item.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <div>
                                <p className="font-bold text-gray-700 text-sm">{item.label}</p>
                                <p className="text-xs text-gray-400">{item.desc}</p>
                            </div>
                            <Toggle
                                enabled={preferences.notifications[item.key]}
                                onChange={v => setNotif(item.key, v)}
                            />
                        </div>
                    ))}
                </div>

                <div className="flex justify-end mt-6">
                    <button onClick={handleSaveProfile} disabled={saving}
                        className="px-8 py-3 bg-black text-white rounded-2xl font-bold hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2">
                        {saving && <LoadingOutlined />} Save Preferences
                    </button>
                </div>
            </div>

            {/* ── Password ── */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                        <LockOutlined className="text-lg" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Security</h2>
                        <p className="text-sm text-gray-500">Change your account password</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-600">Current Password</label>
                        <input type="password" value={passwords.currentPassword}
                            onChange={e => setPasswords(p => ({ ...p, currentPassword: e.target.value }))}
                            className={inputNoCls} placeholder="Current password" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-600">New Password</label>
                        <input type="password" value={passwords.newPassword}
                            onChange={e => setPasswords(p => ({ ...p, newPassword: e.target.value }))}
                            className={inputNoCls} placeholder="Min 6 characters" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-600">Confirm Password</label>
                        <input type="password" value={passwords.confirmPassword}
                            onChange={e => setPasswords(p => ({ ...p, confirmPassword: e.target.value }))}
                            className={inputNoCls} placeholder="Repeat new password" />
                    </div>
                </div>
                <div className="flex justify-end mt-6">
                    <button onClick={handleChangePassword} disabled={savingPass}
                        className="px-8 py-3 bg-gray-900 text-white rounded-2xl font-bold hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2">
                        {savingPass && <LoadingOutlined />} Change Password
                    </button>
                </div>
            </div>

        </div>
    );
}