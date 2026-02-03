import React, { useState } from 'react';
import { Phone, Mail, User, FileText, CheckCircle, X } from 'lucide-react';

const FeedbackForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        country_code: '+91',
        phone_number: '',
        certification_interest: '',
        questions: '',
        source_route: 'webinar-one'
    });


    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccessPopup, setShowSuccessPopup] = useState(false);

    const countryCodes = [
        { code: '+91', country: 'India' },
        { code: '+1', country: 'USA/Canada' },
        { code: '+44', country: 'UK' },
        { code: '+971', country: 'UAE' },
        { code: '+65', country: 'Singapore' },
        { code: '+61', country: 'Australia' }
    ];

    const certifications = [
        'C|EH CERTIFICATION',
        'C|SA CERTIFICATION',
        'C|PENT AI (PENETRATION TESTING)'
    ];

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.phone_number) {
            newErrors.phone_number = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phone_number)) {
            newErrors.phone_number = 'Phone number must be exactly 10 digits';
        }

        if (!formData.certification_interest) {
            newErrors.certification_interest = 'Please select a certification';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch('https://campus.internshipstudio.com/api/counsellors/submit_request.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (data.success) {
                setShowSuccessPopup(true);
                setFormData({
                    name: '',
                    email: '',
                    country_code: '+91',
                    phone_number: '',
                    certification_interest: '',
                    questions: ''
                });
                setErrors({});
            } else {
                alert(data.message || 'Submission failed. Please try again.');
            }
        } catch (error) {
            alert('Network error. Please check your connection and try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'phone_number') {
            const numericValue = value.replace(/\D/g, '').slice(0, 10);
            setFormData(prev => ({ ...prev, [name]: numericValue }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const closeSuccessPopup = () => {
        setShowSuccessPopup(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-2xl">
                <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-blue-100">
                    {/* Header */}
                    <div className="text-center mb-6 sm:mb-8">
                        <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-3 sm:mb-4">
                            <FileText className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                            Feedback Form
                        </h1>
                        <p className="text-sm sm:text-base text-gray-600">
                            Get expert guidance on your certification journey
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Name *
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className={`w-full pl-11 pr-4 py-3 text-sm border ${errors.name ? 'border-red-500' : 'border-gray-300'
                                        } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50`}
                                />
                            </div>
                            {errors.name && (
                                <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.name}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address *
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your.email@example.com"
                                    className={`w-full pl-11 pr-4 py-3 text-sm border ${errors.email ? 'border-red-500' : 'border-gray-300'
                                        } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50`}
                                />
                            </div>
                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.email}</p>
                            )}
                        </div>

                        {/* Phone Number with Country Code */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Phone Number *
                            </label>
                            <div className="flex gap-2">
                                <select
                                    name="country_code"
                                    value={formData.country_code}
                                    onChange={handleChange}
                                    className="w-28 sm:w-32 px-3 py-3 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-50"
                                >
                                    {countryCodes.map((item) => (
                                        <option key={item.code} value={item.code}>
                                            {item.code} {item.country}
                                        </option>
                                    ))}
                                </select>
                                <div className="relative flex-1">
                                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="tel"
                                        name="phone_number"
                                        value={formData.phone_number}
                                        onChange={handleChange}
                                        placeholder="10 digit number"
                                        maxLength="10"
                                        className={`w-full pl-11 pr-4 py-3 text-sm border ${errors.phone_number ? 'border-red-500' : 'border-gray-300'
                                            } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50`}
                                    />
                                </div>
                            </div>
                            {errors.phone_number && (
                                <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.phone_number}</p>
                            )}
                        </div>

                        {/* Certification Interest */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                In which certification are you interested? *
                            </label>
                            <select
                                name="certification_interest"
                                value={formData.certification_interest}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 text-sm border ${errors.certification_interest ? 'border-red-500' : 'border-gray-300'
                                    } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50`}
                            >
                                <option value="">Select a certification</option>
                                {certifications.map((cert) => (
                                    <option key={cert} value={cert}>
                                        {cert}
                                    </option>
                                ))}
                            </select>
                            {errors.certification_interest && (
                                <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.certification_interest}</p>
                            )}
                        </div>

                        {/* Questions */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Do you have any questions? Mention here.
                            </label>
                            <textarea
                                name="questions"
                                value={formData.questions}
                                onChange={handleChange}
                                placeholder="Type your questions or concerns here..."
                                rows="4"
                                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 resize-none"
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3.5 rounded-xl hover:shadow-lg transform hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''
                                }`}
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Submitting...
                                </span>
                            ) : (
                                'Submit Request'
                            )}
                        </button>
                    </form>
                </div>

                
            </div>

            {/* Success Popup */}
            {showSuccessPopup && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative animate-scale-in">
                        <button
                            onClick={closeSuccessPopup}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>

                            <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                Request Submitted!
                            </h2>

                            <p className="text-gray-600 mb-6">
                                Thank you for your interest.
                            </p>

                            

                            <button
                                onClick={closeSuccessPopup}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-xl hover:shadow-lg transition-all"
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes scale-in {
                    from {
                        opacity: 0;
                        transform: scale(0.9);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-scale-in {
                    animation: scale-in 0.3s ease-out;
                }
            `}</style>
        </div>
    );
};

export default FeedbackForm;