import React, { useState } from 'react';
import { FaUpload, FaPalette, FaBell, FaUsers, FaSave, FaCog } from 'react-icons/fa';

const Settings = () => {
  const [settings, setSettings] = useState({
    emailAlerts: true,
    smsAlerts: false,
    primaryColor: '#3b82f6',
  });

  const handleToggle = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const colorPresets = [
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Purple', value: '#8b5cf6' },
    { name: 'Green', value: '#10b981' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Orange', value: '#f59e0b' },
  ];

  const modules = [
    { name: 'Dashboard', enabled: true, icon: '📊' },
    { name: 'Students', enabled: true, icon: '👨‍🎓' },
    { name: 'Analytics', enabled: true, icon: '📈' },
    { name: 'Companies', enabled: true, icon: '🏢' },
    { name: 'Drive Management', enabled: true, icon: '📅' },
    { name: 'Reports', enabled: false, icon: '📄' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
            Portal Settings
          </h1>
          <p className="text-gray-600 mt-1">Customize your TPO portal configuration</p>
        </div>
        <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2">
          <FaSave />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Logo Upload */}
          <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2" style={{ fontFamily: 'Sora, sans-serif' }}>
              <FaUpload className="text-blue-600" />
              College Branding
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Upload College Logo
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 transition-colors cursor-pointer group">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <FaUpload className="text-blue-600 text-2xl" />
                  </div>
                  <p className="text-gray-700 font-medium mb-1">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-500">PNG, JPG up to 5MB</p>
                </div>
                <p className="text-xs text-gray-500 mt-2">Recommended size: 200 x 200 pixels</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm font-semibold text-gray-700 mb-3">Preview</p>
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">BC</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">BVEC TPO Portal</p>
                    <p className="text-sm text-gray-600">Training & Placement</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Theme Customization */}
          <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2" style={{ fontFamily: 'Sora, sans-serif' }}>
              <FaPalette className="text-purple-600" />
              Theme Color
            </h2>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Color
                  </label>
                  <input
                    type="color"
                    value={settings.primaryColor}
                    onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                    className="w-full h-12 rounded-xl cursor-pointer border-2 border-gray-300"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hex Code
                  </label>
                  <input
                    type="text"
                    value={settings.primaryColor}
                    onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Quick Presets
                </label>
                <div className="flex gap-3">
                  {colorPresets.map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => setSettings({ ...settings, primaryColor: preset.value })}
                      className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                        settings.primaryColor === preset.value
                          ? 'border-gray-900 ring-2 ring-gray-900 ring-offset-2'
                          : 'border-gray-200 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: preset.value }}
                    >
                      <span className="text-white font-semibold text-sm">{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm font-semibold text-gray-700 mb-3">Theme Preview</p>
                <div className="space-y-2">
                  <button
                    className="w-full py-3 rounded-xl text-white font-semibold shadow-lg"
                    style={{ backgroundColor: settings.primaryColor }}
                  >
                    Primary Button
                  </button>
                  <div className="flex gap-2">
                    <div className="h-2 flex-1 rounded-full" style={{ backgroundColor: settings.primaryColor }}></div>
                    <div className="h-2 flex-1 rounded-full opacity-60" style={{ backgroundColor: settings.primaryColor }}></div>
                    <div className="h-2 flex-1 rounded-full opacity-30" style={{ backgroundColor: settings.primaryColor }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notification Rules */}
          <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2" style={{ fontFamily: 'Sora, sans-serif' }}>
              <FaBell className="text-orange-600" />
              Notification Settings
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div>
                  <p className="font-semibold text-gray-900">Email Alerts</p>
                  <p className="text-sm text-gray-600">Receive notifications via email</p>
                </div>
                <button
                  onClick={() => handleToggle('emailAlerts')}
                  className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${
                    settings.emailAlerts ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                      settings.emailAlerts ? 'translate-x-8' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div>
                  <p className="font-semibold text-gray-900">SMS Alerts</p>
                  <p className="text-sm text-gray-600">Receive notifications via SMS</p>
                </div>
                <button
                  onClick={() => handleToggle('smsAlerts')}
                  className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${
                    settings.smsAlerts ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                      settings.smsAlerts ? 'translate-x-8' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Module Management */}
          <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-left">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2" style={{ fontFamily: 'Sora, sans-serif' }}>
              <FaCog className="text-gray-600" />
              Modules
            </h2>

            <div className="space-y-3">
              {modules.map((module, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    module.enabled
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{module.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{module.name}</p>
                      <p className="text-xs text-gray-600">
                        {module.enabled ? 'Active' : 'Disabled'}
                      </p>
                    </div>
                    {module.enabled && (
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl animate-slide-left" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 py-3 rounded-xl font-medium transition-all text-left px-4">
                <FaUsers className="inline mr-2" />
                Manage Users
              </button>
              <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 py-3 rounded-xl font-medium transition-all text-left px-4">
                <FaCog className="inline mr-2" />
                System Config
              </button>
              <button className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 py-3 rounded-xl font-medium transition-all text-left px-4">
                <FaBell className="inline mr-2" />
                Notifications
              </button>
            </div>
          </div>

          {/* Help Section */}
          <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-left" style={{ animationDelay: '0.2s' }}>
            <h3 className="font-bold text-gray-900 mb-4">Need Help?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Contact support for assistance with portal configuration and settings.
            </p>
            <button className="w-full bg-gray-100 hover:bg-gray-200 py-2.5 rounded-xl font-medium transition-colors text-gray-900">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
