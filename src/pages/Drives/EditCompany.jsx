import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaBuilding, FaSave, FaUpload, FaTimes } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import apiService from '../../services/api';
import { uploadToS3 } from '../../utils/UploadtoS3';

const EditCompany = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [uploadingLogo, setUploadingLogo] = useState(false);
    const [logoType, setLogoType] = useState('url');
    const [logoPreview, setLogoPreview] = useState('');
    
    const [formData, setFormData] = useState({
        companyName: '',
        role: '',
        department: '',
        status: 'Active',
        applicants: 0,
        packageMin: '',
        packageMax: '',
        logo: ''
    });

    const departments = ['Computer Science', 'Information Tech', 'Electronics', 'Mechanical', 'Civil', 'All Branches', 'Engineering', 'Business'];
    const statuses = ['Active', 'Shortlisted', 'Received', 'Closed'];

    // Predefined gradient colors
    const gradientColors = [
        'from-red-500 to-orange-500',
        'from-blue-500 to-cyan-500',
        'from-indigo-600 to-blue-600',
        'from-purple-600 to-indigo-600',
        'from-green-500 to-emerald-500'
    ];
    const [companyColor] = useState(gradientColors[Math.floor(Math.random() * gradientColors.length)]);

    useEffect(() => {
        fetchCompanyDetails();
    }, [id]);

    const fetchCompanyDetails = async () => {
        try {
            setLoading(true);
            const response = await apiService.getCompany(id);

            if (response.success) {
                const company = response.data;
                
                // Determine if logo is URL or initials
                const isLogoUrl = company.logo && (company.logo.startsWith('http') || company.logo.startsWith('https'));
                setLogoType(isLogoUrl ? 'upload' : 'url');
                setLogoPreview(company.logo || '');

                setFormData({
                    companyName: company.company_name || company.company || '',
                    role: company.role || '',
                    department: company.department || '',
                    status: company.status || 'Active',
                    applicants: company.applicants || 0,
                    packageMin: company.package_min || '',
                    packageMax: company.package_max || '',
                    logo: company.logo || ''
                });
            }
        } catch (error) {
            toast.error('Failed to fetch company details');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleLogoUrlChange = (e) => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, logo: value }));
        setLogoPreview(value);
    };

    const handleLogoFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please upload an image file");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size should be less than 5MB");
            return;
        }

        setUploadingLogo(true);
        const uploadToast = toast.loading("Uploading logo to AWS...");

        try {
            const result = await uploadToS3(file, "company_logo");

            if (result.success) {
                const awsUrl = result.url;

                setFormData(prev => ({
                    ...prev,
                    logo: awsUrl
                }));

                setLogoPreview(awsUrl);

                toast.success("Logo uploaded successfully!", { id: uploadToast });
            } else {
                toast.error(result.message || "Upload failed", { id: uploadToast });
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to upload logo", { id: uploadToast });
        } finally {
            setUploadingLogo(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.companyName || !formData.role || !formData.department) {
            toast.error('Please fill all required fields');
            return;
        }

        const loadingToast = toast.loading('Updating company...');

        try {
            const logoToSend = formData.logo;

            const submitData = {
                companyName: formData.companyName,
                role: formData.role,
                department: formData.department,
                status: formData.status,
                applicants: parseInt(formData.applicants) || 0,
                packageMin: parseFloat(formData.packageMin) || 0,
                packageMax: parseFloat(formData.packageMax) || 0,
                logo: logoToSend
            };

            const response = await apiService.updateCompany(id, submitData);

            if (response.success) {
                toast.success(response.message, { id: loadingToast });
                navigate(`/companies/${id}`);
            } else {
                toast.error(response.message, { id: loadingToast });
            }
        } catch (error) {
            console.error('Submit error:', error);
            toast.error(error.message || 'Update failed', { id: loadingToast });
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading company details...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <Toaster position="top-right" />

            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(`/companies/${id}`)}
                        className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
                    >
                        <FaArrowLeft />
                        Back
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
                            Edit Company
                        </h1>
                        <p className="text-gray-600 mt-1">Update company information and details</p>
                    </div>
                </div>
            </div>

            {/* Form Card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header with gradient */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-6">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                            <FaBuilding className="text-3xl" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">Company Information</h2>
                            <p className="text-blue-100">Update recruitment drive details</p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {/* Logo Section */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border-2 border-blue-200">
                        <label className="block text-sm font-semibold text-gray-700 mb-4">
                            Company Logo
                        </label>

                        {/* Logo Preview */}
                        {(formData.logo || logoPreview) && (
                            <div className="mb-4 flex justify-center">
                                {(formData.logo && formData.logo.startsWith("http")) || (logoPreview && logoPreview.startsWith("http")) ? (
                                    <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-lg bg-white p-2">
                                        <img
                                            src={formData.logo || logoPreview}
                                            alt="Logo Preview"
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                console.error("Image failed to load");
                                                e.target.style.display = 'none';
                                            }}
                                        />
                                    </div>
                                ) : (
                                    <div className={`w-32 h-32 bg-gradient-to-br ${companyColor} rounded-2xl flex items-center justify-center text-white font-bold text-4xl shadow-lg`}>
                                        {(formData.logo || logoPreview).substring(0, 2).toUpperCase()}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Logo Type Selector */}
                        <div className="flex gap-3 mb-4">
                            <button
                                type="button"
                                onClick={() => {
                                    setLogoType('url');
                                    if (formData.logo.startsWith('http')) {
                                        setFormData(prev => ({ ...prev, logo: '' }));
                                        setLogoPreview('');
                                    }
                                }}
                                disabled={uploadingLogo}
                                className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all ${
                                    logoType === 'url'
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-blue-300'
                                }`}
                            >
                                Text/URL
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setLogoType('upload');
                                    if (!formData.logo.startsWith('http')) {
                                        setFormData(prev => ({ ...prev, logo: '' }));
                                        setLogoPreview('');
                                    }
                                }}
                                disabled={uploadingLogo}
                                className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all ${
                                    logoType === 'upload'
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-blue-300'
                                }`}
                            >
                                Upload Image
                            </button>
                        </div>

                        {/* Logo URL/Text Input */}
                        {logoType === 'url' && (
                            <div>
                                <input
                                    type="text"
                                    name="logo"
                                    value={formData.logo}
                                    onChange={handleLogoUrlChange}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                    placeholder="Enter initials (e.g., TM) or logo URL"
                                />
                                <p className="text-xs text-gray-600 mt-2">
                                    Enter company initials or paste a logo URL
                                </p>
                            </div>
                        )}

                        {/* Logo Upload Input */}
                        {logoType === 'upload' && (
                            <div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleLogoFileChange}
                                    disabled={uploadingLogo}
                                    className="hidden"
                                    id="logoUpload"
                                />
                                <label
                                    htmlFor="logoUpload"
                                    className={`flex flex-col items-center justify-center gap-3 px-6 py-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                                        uploadingLogo
                                            ? 'border-gray-300 bg-gray-50 cursor-not-allowed'
                                            : 'border-blue-300 hover:border-blue-500 bg-white hover:bg-blue-50'
                                    }`}
                                >
                                    {uploadingLogo ? (
                                        <>
                                            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
                                            <span className="text-blue-600 font-semibold">Uploading to AWS...</span>
                                        </>
                                    ) : (
                                        <>
                                            <FaUpload className="text-blue-600 text-3xl" />
                                            <span className="text-blue-600 font-semibold">Click to upload logo</span>
                                            <span className="text-xs text-gray-500">PNG, JPG, SVG up to 5MB</span>
                                        </>
                                    )}
                                </label>
                            </div>
                        )}
                    </div>

                    {/* Form Fields Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Company Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                placeholder="Tech Mahindra"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Role/Position <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="role"
                                value={formData.role}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                placeholder="Software Engineer"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Department <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="department"
                                value={formData.department}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                required
                            >
                                <option value="">Select Department</option>
                                {departments.map(dept => (
                                    <option key={dept} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Status
                            </label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            >
                                {statuses.map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Number of Applicants
                            </label>
                            <input
                                type="number"
                                name="applicants"
                                value={formData.applicants}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                placeholder="0"
                                min="0"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Package (Min LPA)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                name="packageMin"
                                value={formData.packageMin}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                placeholder="3.5"
                                min="0"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Package (Max LPA)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                name="packageMax"
                                value={formData.packageMax}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                placeholder="8.0"
                                min="0"
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-6 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={() => navigate(`/companies/${id}`)}
                            className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={uploadingLogo}
                            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            <FaSave />
                            Update Company
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditCompany;