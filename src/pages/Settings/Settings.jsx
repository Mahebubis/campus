// import React, { useState } from 'react';
// import { FaUpload, FaPalette, FaBell, FaUsers, FaSave, FaCog } from 'react-icons/fa';

// const Settings = () => {
//   const [settings, setSettings] = useState({
//     emailAlerts: true,
//     smsAlerts: false,
//     primaryColor: '#3b82f6',
//   });

//   const handleToggle = (setting) => {
//     setSettings(prev => ({
//       ...prev,
//       [setting]: !prev[setting]
//     }));
//   };

//   const colorPresets = [
//     { name: 'Blue', value: '#3b82f6' },
//     { name: 'Purple', value: '#8b5cf6' },
//     { name: 'Green', value: '#10b981' },
//     { name: 'Red', value: '#ef4444' },
//     { name: 'Orange', value: '#f59e0b' },
//   ];

//   const modules = [
//     { name: 'Dashboard', enabled: true, icon: '📊' },
//     { name: 'Students', enabled: true, icon: '👨‍🎓' },
//     { name: 'Analytics', enabled: true, icon: '📈' },
//     { name: 'Companies', enabled: true, icon: '🏢' },
//     { name: 'Drive Management', enabled: true, icon: '📅' },
//     { name: 'Reports', enabled: false, icon: '📄' },
//   ];

//   return (
//     <div className="space-y-6 animate-fade-in">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//             Portal Settings
//           </h1>
//           <p className="text-gray-600 mt-1">Customize your TPO portal configuration</p>
//         </div>
//         <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2">
//           <FaSave />
//           Save Changes
//         </button>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Main Settings */}
//         <div className="lg:col-span-2 space-y-6">
//           {/* Logo Upload */}
//           <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
//             <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2" style={{ fontFamily: 'Sora, sans-serif' }}>
//               <FaUpload className="text-blue-600" />
//               College Branding
//             </h2>
            
//             <div className="space-y-6">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-3">
//                   Upload College Logo
//                 </label>
//                 <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 transition-colors cursor-pointer group">
//                   <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
//                     <FaUpload className="text-blue-600 text-2xl" />
//                   </div>
//                   <p className="text-gray-700 font-medium mb-1">Click to upload or drag and drop</p>
//                   <p className="text-sm text-gray-500">PNG, JPG up to 5MB</p>
//                 </div>
//                 <p className="text-xs text-gray-500 mt-2">Recommended size: 200 x 200 pixels</p>
//               </div>

//               <div className="p-4 bg-gray-50 rounded-xl">
//                 <p className="text-sm font-semibold text-gray-700 mb-3">Preview</p>
//                 <div className="flex items-center gap-3">
//                   <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
//                     <span className="text-white text-2xl font-bold">BC</span>
//                   </div>
//                   <div>
//                     <p className="font-bold text-gray-900">BVEC TPO Portal</p>
//                     <p className="text-sm text-gray-600">Training & Placement</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Theme Customization */}
//           <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.1s' }}>
//             <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2" style={{ fontFamily: 'Sora, sans-serif' }}>
//               <FaPalette className="text-purple-600" />
//               Theme Color
//             </h2>

//             <div className="space-y-4">
//               <div className="flex items-center gap-4">
//                 <div className="flex-1">
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Select Color
//                   </label>
//                   <input
//                     type="color"
//                     value={settings.primaryColor}
//                     onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
//                     className="w-full h-12 rounded-xl cursor-pointer border-2 border-gray-300"
//                   />
//                 </div>
//                 <div className="flex-1">
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Hex Code
//                   </label>
//                   <input
//                     type="text"
//                     value={settings.primaryColor}
//                     onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
//                     className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none font-mono"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-3">
//                   Quick Presets
//                 </label>
//                 <div className="flex gap-3">
//                   {colorPresets.map((preset) => (
//                     <button
//                       key={preset.name}
//                       onClick={() => setSettings({ ...settings, primaryColor: preset.value })}
//                       className={`flex-1 p-4 rounded-xl border-2 transition-all ${
//                         settings.primaryColor === preset.value
//                           ? 'border-gray-900 ring-2 ring-gray-900 ring-offset-2'
//                           : 'border-gray-200 hover:border-gray-400'
//                       }`}
//                       style={{ backgroundColor: preset.value }}
//                     >
//                       <span className="text-white font-semibold text-sm">{preset.name}</span>
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="p-4 bg-gray-50 rounded-xl">
//                 <p className="text-sm font-semibold text-gray-700 mb-3">Theme Preview</p>
//                 <div className="space-y-2">
//                   <button
//                     className="w-full py-3 rounded-xl text-white font-semibold shadow-lg"
//                     style={{ backgroundColor: settings.primaryColor }}
//                   >
//                     Primary Button
//                   </button>
//                   <div className="flex gap-2">
//                     <div className="h-2 flex-1 rounded-full" style={{ backgroundColor: settings.primaryColor }}></div>
//                     <div className="h-2 flex-1 rounded-full opacity-60" style={{ backgroundColor: settings.primaryColor }}></div>
//                     <div className="h-2 flex-1 rounded-full opacity-30" style={{ backgroundColor: settings.primaryColor }}></div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Notification Rules */}
//           <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.2s' }}>
//             <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2" style={{ fontFamily: 'Sora, sans-serif' }}>
//               <FaBell className="text-orange-600" />
//               Notification Settings
//             </h2>

//             <div className="space-y-4">
//               <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
//                 <div>
//                   <p className="font-semibold text-gray-900">Email Alerts</p>
//                   <p className="text-sm text-gray-600">Receive notifications via email</p>
//                 </div>
//                 <button
//                   onClick={() => handleToggle('emailAlerts')}
//                   className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${
//                     settings.emailAlerts ? 'bg-blue-600' : 'bg-gray-300'
//                   }`}
//                 >
//                   <span
//                     className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
//                       settings.emailAlerts ? 'translate-x-8' : 'translate-x-1'
//                     }`}
//                   />
//                 </button>
//               </div>

//               <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
//                 <div>
//                   <p className="font-semibold text-gray-900">SMS Alerts</p>
//                   <p className="text-sm text-gray-600">Receive notifications via SMS</p>
//                 </div>
//                 <button
//                   onClick={() => handleToggle('smsAlerts')}
//                   className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${
//                     settings.smsAlerts ? 'bg-blue-600' : 'bg-gray-300'
//                   }`}
//                 >
//                   <span
//                     className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
//                       settings.smsAlerts ? 'translate-x-8' : 'translate-x-1'
//                     }`}
//                   />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Sidebar */}
//         <div className="space-y-6">
//           {/* Module Management */}
//           <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-left">
//             <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2" style={{ fontFamily: 'Sora, sans-serif' }}>
//               <FaCog className="text-gray-600" />
//               Modules
//             </h2>

//             <div className="space-y-3">
//               {modules.map((module, index) => (
//                 <div
//                   key={index}
//                   className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
//                     module.enabled
//                       ? 'border-blue-500 bg-blue-50'
//                       : 'border-gray-200 bg-gray-50 opacity-60'
//                   }`}
//                 >
//                   <div className="flex items-center gap-3">
//                     <span className="text-2xl">{module.icon}</span>
//                     <div className="flex-1">
//                       <p className="font-semibold text-gray-900">{module.name}</p>
//                       <p className="text-xs text-gray-600">
//                         {module.enabled ? 'Active' : 'Disabled'}
//                       </p>
//                     </div>
//                     {module.enabled && (
//                       <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Quick Actions */}
//           <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl animate-slide-left" style={{ animationDelay: '0.1s' }}>
//             <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
//             <div className="space-y-3">
//               <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 py-3 rounded-xl font-medium transition-all text-left px-4">
//                 <FaUsers className="inline mr-2" />
//                 Manage Users
//               </button>
//               <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 py-3 rounded-xl font-medium transition-all text-left px-4">
//                 <FaCog className="inline mr-2" />
//                 System Config
//               </button>
//               <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 py-3 rounded-xl font-medium transition-all text-left px-4">
//                 <FaBell className="inline mr-2" />
//                 Notifications
//               </button>
//             </div>
//           </div>

//           {/* Help Section */}
//           <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-left" style={{ animationDelay: '0.2s' }}>
//             <h3 className="font-bold text-gray-900 mb-4">Need Help?</h3>
//             <p className="text-sm text-gray-600 mb-4">
//               Contact support for assistance with portal configuration and settings.
//             </p>
//             <button className="w-full bg-gray-100 hover:bg-gray-200 py-2.5 rounded-xl font-medium transition-colors text-gray-900">
//               Contact Support
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Settings;

















// import React, { useState, useEffect } from 'react';
// import { FaSave, FaUndo, FaPalette, FaImage, FaBuilding } from 'react-icons/fa';
// import toast, { Toaster } from 'react-hot-toast';
// import apiService from '../../services/api';

// const Settings = () => {
//   const [settings, setSettings] = useState({
//     college_name: '',
//     college_logo: '',
//     primary_color: '#3b82f6',
//     secondary_color: '#6366f1',
//     contact_email: '',
//     contact_phone: '',
//     address: '',
//     website: '',
//     placement_officer_name: '',
//     placement_officer_email: '',
//     placement_officer_phone: ''
//   });

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [hasChanges, setHasChanges] = useState(false);

//   const colorPresets = [
//     { name: 'Blue', primary: '#3b82f6', secondary: '#6366f1' },
//     { name: 'Purple', primary: '#9333ea', secondary: '#a855f7' },
//     { name: 'Green', primary: '#10b981', secondary: '#34d399' },
//     { name: 'Red', primary: '#ef4444', secondary: '#f87171' },
//     { name: 'Orange', primary: '#f97316', secondary: '#fb923c' }
//   ];

//   useEffect(() => {
//     fetchSettings();
//   }, []);

//   const fetchSettings = async () => {
//     try {
//       setLoading(true);
//       const response = await apiService.getSettings();
      
//       if (response.success) {
//         setSettings(prevSettings => ({
//           ...prevSettings,
//           ...response.data
//         }));
//       }
//     } catch (error) {
//       toast.error('Failed to fetch settings');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setSettings(prev => ({ ...prev, [name]: value }));
//     setHasChanges(true);
//   };

//   const handleColorPresetClick = (preset) => {
//     setSettings(prev => ({
//       ...prev,
//       primary_color: preset.primary,
//       secondary_color: preset.secondary
//     }));
//     setHasChanges(true);
//   };

//   const handleSave = async (e) => {
//     e.preventDefault();
    
//     setSaving(true);
//     const loadingToast = toast.loading('Saving settings...');

//     try {
//       const response = await apiService.updateSettings(settings);

//       if (response.success) {
//         toast.success(response.message, { id: loadingToast });
//         setHasChanges(false);
//         // Optionally refresh to apply new settings
//         // window.location.reload();
//       } else {
//         toast.error(response.message, { id: loadingToast });
//       }
//     } catch (error) {
//       toast.error('Failed to save settings', { id: loadingToast });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleReset = () => {
//     if (window.confirm('Are you sure you want to reset all changes?')) {
//       fetchSettings();
//       setHasChanges(false);
//       toast.success('Settings reset');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 animate-fade-in">
//       <Toaster position="top-right" />

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//             Portal Settings
//           </h1>
//           <p className="text-gray-600 mt-1">Customize your TPO portal configuration</p>
//         </div>
//       </div>

//       <form onSubmit={handleSave} className="space-y-6">
//         {/* College Branding */}
//         <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
//           <div className="flex items-center gap-3 mb-6">
//             <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
//               <FaBuilding className="text-white text-xl" />
//             </div>
//             <div>
//               <h2 className="text-xl font-bold text-gray-900">College Branding</h2>
//               <p className="text-sm text-gray-600">Upload college logo and set branding</p>
//             </div>
//           </div>

//           <div className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 College Name
//               </label>
//               <input
//                 type="text"
//                 name="college_name"
//                 value={settings.college_name}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                 placeholder="Enter college name"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 College Logo URL
//               </label>
//               <div className="flex gap-3">
//                 <input
//                   type="text"
//                   name="college_logo"
//                   value={settings.college_logo}
//                   onChange={handleChange}
//                   className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                   placeholder="Enter logo URL or upload"
//                 />
//                 <button
//                   type="button"
//                   className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-all flex items-center gap-2"
//                 >
//                   <FaImage />
//                   Upload
//                 </button>
//               </div>
//               {settings.college_logo && (
//                 <div className="mt-3">
//                   <img
//                     src={settings.college_logo}
//                     alt="College Logo Preview"
//                     className="h-20 w-auto object-contain border rounded-lg p-2"
//                   />
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Theme Color */}
//         <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
//           <div className="flex items-center gap-3 mb-6">
//             <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
//               <FaPalette className="text-white text-xl" />
//             </div>
//             <div>
//               <h2 className="text-xl font-bold text-gray-900">Theme Color</h2>
//               <p className="text-sm text-gray-600">Select color scheme for the portal</p>
//             </div>
//           </div>

//           {/* Color Presets */}
//           <div className="mb-6">
//             <label className="block text-sm font-medium text-gray-700 mb-3">
//               Quick Presets
//             </label>
//             <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
//               {colorPresets.map((preset) => (
//                 <button
//                   key={preset.name}
//                   type="button"
//                   onClick={() => handleColorPresetClick(preset)}
//                   className="p-4 border-2 border-gray-200 rounded-xl hover:border-gray-400 transition-all text-center group"
//                 >
//                   <div className="flex justify-center gap-2 mb-2">
//                     <div
//                       className="w-8 h-8 rounded-lg shadow-md group-hover:scale-110 transition-transform"
//                       style={{ backgroundColor: preset.primary }}
//                     ></div>
//                     <div
//                       className="w-8 h-8 rounded-lg shadow-md group-hover:scale-110 transition-transform"
//                       style={{ backgroundColor: preset.secondary }}
//                     ></div>
//                   </div>
//                   <p className="text-sm font-medium text-gray-700">{preset.name}</p>
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Custom Colors */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Primary Color
//               </label>
//               <div className="flex gap-3">
//                 <input
//                   type="color"
//                   name="primary_color"
//                   value={settings.primary_color}
//                   onChange={handleChange}
//                   className="h-12 w-16 rounded-lg cursor-pointer border-2 border-gray-300"
//                 />
//                 <input
//                   type="text"
//                   name="primary_color"
//                   value={settings.primary_color}
//                   onChange={handleChange}
//                   className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                   placeholder="#3b82f6"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Secondary Color
//               </label>
//               <div className="flex gap-3">
//                 <input
//                   type="color"
//                   name="secondary_color"
//                   value={settings.secondary_color}
//                   onChange={handleChange}
//                   className="h-12 w-16 rounded-lg cursor-pointer border-2 border-gray-300"
//                 />
//                 <input
//                   type="text"
//                   name="secondary_color"
//                   value={settings.secondary_color}
//                   onChange={handleChange}
//                   className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                   placeholder="#6366f1"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Preview */}
//           <div className="mt-6 p-4 bg-gray-50 rounded-lg">
//             <p className="text-sm font-medium text-gray-700 mb-3">Preview</p>
//             <div className="flex gap-3">
//               <div
//                 className="flex-1 h-12 rounded-lg flex items-center justify-center text-white font-semibold shadow-md"
//                 style={{ 
//                   background: `linear-gradient(to right, ${settings.primary_color}, ${settings.secondary_color})` 
//                 }}
//               >
//                 Sample Button
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Contact Information */}
//         <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
//           <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h2>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Contact Email
//               </label>
//               <input
//                 type="email"
//                 name="contact_email"
//                 value={settings.contact_email}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                 placeholder="contact@college.edu"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Contact Phone
//               </label>
//               <input
//                 type="tel"
//                 name="contact_phone"
//                 value={settings.contact_phone}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                 placeholder="+1 234 567 8900"
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Address
//               </label>
//               <textarea
//                 name="address"
//                 value={settings.address}
//                 onChange={handleChange}
//                 rows="2"
//                 className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
//                 placeholder="College address"
//               ></textarea>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Website
//               </label>
//               <input
//                 type="url"
//                 name="website"
//                 value={settings.website}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                 placeholder="https://www.college.edu"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Placement Officer Details */}
//         <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
//           <h2 className="text-xl font-bold text-gray-900 mb-4">Placement Officer Details</h2>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Officer Name
//               </label>
//               <input
//                 type="text"
//                 name="placement_officer_name"
//                 value={settings.placement_officer_name}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                 placeholder="Dr. John Doe"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Officer Email
//               </label>
//               <input
//                 type="email"
//                 name="placement_officer_email"
//                 value={settings.placement_officer_email}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                 placeholder="placement@college.edu"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Officer Phone
//               </label>
//               <input
//                 type="tel"
//                 name="placement_officer_phone"
//                 value={settings.placement_officer_phone}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                 placeholder="+1 234 567 8900"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex gap-4 justify-end">
//           <button
//             type="button"
//             onClick={handleReset}
//             disabled={!hasChanges || saving}
//             className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//           >
//             <FaUndo />
//             Reset Changes
//           </button>
//           <button
//             type="submit"
//             disabled={!hasChanges || saving}
//             className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//           >
//             <FaSave />
//             {saving ? 'Saving...' : 'Save Changes'}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Settings;


















import React, { useState, useEffect } from 'react';
import { 
  FaSave, FaUndo, FaPalette, FaImage, FaBuilding, FaEnvelope, 
  FaPhone, FaMapMarkerAlt, FaGlobe, FaUser, FaUpload, FaTimes,
  FaCheckCircle, FaSpinner, FaCamera, FaPaintBrush
} from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import apiService from '../../services/api';
import { uploadToS3, validateImageFile, createImagePreview } from '../../utils/UploadtoS3';

const Settings = () => {
  const [settings, setSettings] = useState({
    college_name: '',
    college_logo: '',
    primary_color: '#3b82f6',
    secondary_color: '#6366f1',
    contact_email: '',
    contact_phone: '',
    address: '',
    website: '',
    placement_officer_name: '',
    placement_officer_email: '',
    placement_officer_phone: ''
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [logoPreview, setLogoPreview] = useState('');
  const [activeTab, setActiveTab] = useState('branding'); // branding, theme, contact, officer

  const colorPresets = [
    { 
      name: 'Ocean Blue', 
      primary: '#3b82f6', 
      secondary: '#6366f1',
      gradient: 'from-blue-500 to-indigo-600',
      description: 'Professional and trustworthy'
    },
    { 
      name: 'Royal Purple', 
      primary: '#9333ea', 
      secondary: '#a855f7',
      gradient: 'from-purple-500 to-pink-600',
      description: 'Creative and innovative'
    },
    { 
      name: 'Fresh Green', 
      primary: '#10b981', 
      secondary: '#34d399',
      gradient: 'from-green-500 to-emerald-600',
      description: 'Growth and success'
    },
    { 
      name: 'Vibrant Red', 
      primary: '#ef4444', 
      secondary: '#f87171',
      gradient: 'from-red-500 to-pink-600',
      description: 'Bold and energetic'
    },
    { 
      name: 'Sunset Orange', 
      primary: '#f97316', 
      secondary: '#fb923c',
      gradient: 'from-orange-500 to-amber-600',
      description: 'Warm and welcoming'
    },
    { 
      name: 'Teal Dream', 
      primary: '#14b8a6', 
      secondary: '#2dd4bf',
      gradient: 'from-teal-500 to-cyan-600',
      description: 'Modern and fresh'
    }
  ];

  useEffect(() => {
    fetchSettings();
  }, []);

  useEffect(() => {
    if (settings.college_logo) {
      setLogoPreview(settings.college_logo);
    }
  }, [settings.college_logo]);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await apiService.getSettings();
      
      if (response.success) {
        setSettings(prevSettings => ({
          ...prevSettings,
          ...response.data
        }));
      }
    } catch (error) {
      toast.error('Failed to fetch settings');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
    setHasChanges(true);
  };

  const handleColorPresetClick = (preset) => {
    setSettings(prev => ({
      ...prev,
      primary_color: preset.primary,
      secondary_color: preset.secondary
    }));
    setHasChanges(true);
    toast.success(`${preset.name} theme applied!`);
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file
    const validation = validateImageFile(file);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    setUploadingLogo(true);
    const uploadToast = toast.loading('Uploading logo...');

    try {
      // Create preview immediately
      const preview = await createImagePreview(file);
      setLogoPreview(preview);

      // Upload to S3
      const result = await uploadToS3(file, 'tpo_logo');

      if (result.success) {
        setSettings(prev => ({
          ...prev,
          college_logo: result.url
        }));
        setHasChanges(true);
        toast.success('Logo uploaded successfully!', { id: uploadToast });
      } else {
        setLogoPreview(settings.college_logo); // Revert preview
        toast.error(result.message, { id: uploadToast });
      }
    } catch (error) {
      setLogoPreview(settings.college_logo); // Revert preview
      toast.error('Failed to upload logo', { id: uploadToast });
      console.error(error);
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleRemoveLogo = () => {
    if (window.confirm('Are you sure you want to remove the logo?')) {
      setSettings(prev => ({ ...prev, college_logo: '' }));
      setLogoPreview('');
      setHasChanges(true);
      toast.success('Logo removed');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    
    setSaving(true);
    const loadingToast = toast.loading('Saving settings...');

    try {
      const response = await apiService.updateSettings(settings);

      if (response.success) {
        toast.success('Settings saved successfully!', { id: loadingToast });
        setHasChanges(false);
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      toast.error('Failed to save settings', { id: loadingToast });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to discard all changes?')) {
      fetchSettings();
      setHasChanges(false);
      toast.success('Changes discarded');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent" style={{ fontFamily: 'Sora, sans-serif' }}>
            Portal Settings
          </h1>
          <p className="text-gray-600 mt-2 text-lg">Customize your TPO portal configuration</p>
        </div>
        
        {hasChanges && (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleReset}
              disabled={saving}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-sm hover:shadow-md"
            >
              <FaUndo />
              Discard
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transform hover:scale-105"
            >
              {saving ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <FaSave />
                  Save Changes
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-lg p-2">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('branding')}
            className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'branding'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FaBuilding />
            Branding
          </button>
          <button
            onClick={() => setActiveTab('theme')}
            className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'theme'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FaPalette />
            Theme
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'contact'
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FaEnvelope />
            Contact
          </button>
          <button
            onClick={() => setActiveTab('officer')}
            className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'officer'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FaUser />
            Officer
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* BRANDING TAB */}
        {activeTab === 'branding' && (
          <div className="space-y-6 animate-fade-in">
            {/* College Logo Upload */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 hover:border-blue-200 transition-all">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <FaCamera className="text-white text-2xl" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">College Logo</h2>
                    <p className="text-gray-600 mt-1">Upload your institution's official logo</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Logo Preview */}
                <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300">
                  {logoPreview ? (
                    <div className="relative group">
                      <img
                        src={logoPreview}
                        alt="College Logo"
                        className="max-h-48 max-w-full object-contain rounded-xl shadow-lg"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={handleRemoveLogo}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all flex items-center gap-2"
                        >
                          <FaTimes />
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <FaImage className="text-gray-400 text-6xl mx-auto mb-4" />
                      <p className="text-gray-500 font-medium">No logo uploaded</p>
                      <p className="text-gray-400 text-sm mt-1">Upload an image to see preview</p>
                    </div>
                  )}
                </div>

                {/* Upload Controls */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Upload New Logo
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      disabled={uploadingLogo}
                      className="hidden"
                      id="logoUpload"
                    />
                    <label
                      htmlFor="logoUpload"
                      className={`flex items-center justify-center gap-3 px-6 py-4 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                        uploadingLogo
                          ? 'border-gray-300 bg-gray-50 cursor-not-allowed'
                          : 'border-blue-300 hover:border-blue-500 bg-blue-50 hover:bg-blue-100'
                      }`}
                    >
                      {uploadingLogo ? (
                        <>
                          <FaSpinner className="text-blue-600 text-xl animate-spin" />
                          <span className="text-blue-600 font-medium">Uploading...</span>
                        </>
                      ) : (
                        <>
                          <FaUpload className="text-blue-600 text-xl" />
                          <span className="text-blue-600 font-medium">Click to upload logo</span>
                        </>
                      )}
                    </label>
                    <p className="text-xs text-gray-500 mt-2">
                      Supported: JPG, PNG, SVG, WebP (max 5MB)
                    </p>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                    <h4 className="text-sm font-semibold text-blue-900 mb-2 flex items-center gap-2">
                      <FaCheckCircle className="text-blue-600" />
                      Logo Guidelines
                    </h4>
                    <ul className="text-xs text-blue-800 space-y-1">
                      <li>• Recommended size: 200x200 pixels minimum</li>
                      <li>• Use transparent background (PNG/SVG)</li>
                      <li>• Keep file size under 5MB</li>
                      <li>• High resolution for best quality</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* College Name */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 hover:border-blue-200 transition-all">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Institution Name
              </label>
              <input
                type="text"
                name="college_name"
                value={settings.college_name}
                onChange={handleChange}
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-lg font-medium"
                placeholder="Enter your institution's full name"
              />
              <p className="text-xs text-gray-500 mt-2">
                This will be displayed across the portal
              </p>
            </div>
          </div>
        )}

        {/* THEME TAB */}
        {activeTab === 'theme' && (
          <div className="space-y-6 animate-fade-in">
            {/* Color Presets */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaPaintBrush className="text-white text-2xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Color Presets</h2>
                  <p className="text-gray-600 mt-1">Choose a pre-designed color scheme</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {colorPresets.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => handleColorPresetClick(preset)}
                    className={`p-6 border-2 rounded-2xl transition-all hover:shadow-xl group ${
                      settings.primary_color === preset.primary && settings.secondary_color === preset.secondary
                        ? 'border-blue-500 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex gap-2">
                        <div
                          className="w-10 h-10 rounded-xl shadow-md group-hover:scale-110 transition-transform"
                          style={{ backgroundColor: preset.primary }}
                        ></div>
                        <div
                          className="w-10 h-10 rounded-xl shadow-md group-hover:scale-110 transition-transform"
                          style={{ backgroundColor: preset.secondary }}
                        ></div>
                      </div>
                      {settings.primary_color === preset.primary && settings.secondary_color === preset.secondary && (
                        <FaCheckCircle className="text-blue-600 text-xl ml-auto" />
                      )}
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg">{preset.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{preset.description}</p>
                    <div 
                      className={`mt-4 px-4 py-2 bg-gradient-to-r ${preset.gradient} rounded-lg text-white text-sm font-medium text-center`}
                    >
                      Preview
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Colors */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Custom Colors</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Primary Color
                  </label>
                  <div className="flex gap-4">
                    <div className="relative">
                      <input
                        type="color"
                        name="primary_color"
                        value={settings.primary_color}
                        onChange={handleChange}
                        className="h-16 w-16 rounded-xl cursor-pointer border-2 border-gray-300 shadow-md hover:shadow-lg transition-all"
                      />
                    </div>
                    <input
                      type="text"
                      name="primary_color"
                      value={settings.primary_color}
                      onChange={handleChange}
                      className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all font-mono"
                      placeholder="#3b82f6"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Secondary Color
                  </label>
                  <div className="flex gap-4">
                    <div className="relative">
                      <input
                        type="color"
                        name="secondary_color"
                        value={settings.secondary_color}
                        onChange={handleChange}
                        className="h-16 w-16 rounded-xl cursor-pointer border-2 border-gray-300 shadow-md hover:shadow-lg transition-all"
                      />
                    </div>
                    <input
                      type="text"
                      name="secondary_color"
                      value={settings.secondary_color}
                      onChange={handleChange}
                      className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all font-mono"
                      placeholder="#6366f1"
                    />
                  </div>
                </div>
              </div>

              {/* Live Preview */}
              <div className="mt-8 p-6 bg-gray-50 rounded-2xl border-2 border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-4">Live Preview</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <div
                    className="flex-1 h-16 rounded-xl flex items-center justify-center text-white font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 cursor-pointer"
                    style={{ 
                      background: `linear-gradient(to right, ${settings.primary_color}, ${settings.secondary_color})` 
                    }}
                  >
                    Primary Button
                  </div>
                  <div
                    className="flex-1 h-16 rounded-xl flex items-center justify-center font-bold shadow-md border-2 transition-all transform hover:scale-105 cursor-pointer"
                    style={{ 
                      color: settings.primary_color,
                      borderColor: settings.primary_color
                    }}
                  >
                    Secondary Button
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CONTACT TAB */}
        {activeTab === 'contact' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaEnvelope className="text-white text-2xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Contact Information</h2>
                  <p className="text-gray-600 mt-1">General contact details for your institution</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <FaEnvelope className="text-gray-400" />
                    Contact Email
                  </label>
                  <input
                    type="email"
                    name="contact_email"
                    value={settings.contact_email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                    placeholder="contact@college.edu"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <FaPhone className="text-gray-400" />
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    name="contact_phone"
                    value={settings.contact_phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                    placeholder="+1 (234) 567-8900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <FaGlobe className="text-gray-400" />
                    Website URL
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={settings.website}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                    placeholder="https://www.college.edu"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <FaMapMarkerAlt className="text-gray-400" />
                    Address
                  </label>
                  <textarea
                    name="address"
                    value={settings.address}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all resize-none"
                    placeholder="123 College Street, City, State 12345"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* OFFICER TAB */}
        {activeTab === 'officer' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaUser className="text-white text-2xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Placement Officer Details</h2>
                  <p className="text-gray-600 mt-1">Information about the TPO in charge</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <FaUser className="text-gray-400" />
                    Officer Name
                  </label>
                  <input
                    type="text"
                    name="placement_officer_name"
                    value={settings.placement_officer_name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    placeholder="Dr. John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <FaEnvelope className="text-gray-400" />
                    Officer Email
                  </label>
                  <input
                    type="email"
                    name="placement_officer_email"
                    value={settings.placement_officer_email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    placeholder="placement@college.edu"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <FaPhone className="text-gray-400" />
                    Officer Phone
                  </label>
                  <input
                    type="tel"
                    name="placement_officer_phone"
                    value={settings.placement_officer_phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    placeholder="+1 (234) 567-8900"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Floating Action Bar */}
        {hasChanges && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 animate-slide-up">
            <div className="bg-white rounded-2xl shadow-2xl p-4 flex items-center gap-4 border-2 border-gray-200">
              <div className="flex items-center gap-3 px-4">
                <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium">Unsaved Changes</span>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={saving}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all disabled:opacity-50"
                >
                  Discard
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg flex items-center gap-2"
                >
                  {saving ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <FaSave />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default Settings;