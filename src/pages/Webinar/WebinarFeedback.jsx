import React, { useState, useRef, useEffect } from 'react';
import { Star, Mail, Phone, Award, Download, Sparkles, CheckCircle } from 'lucide-react';

const WebinarFeedback = () => {
    const certRef = useRef(null);
    const [step, setStep] = useState('form');
    const [loading, setLoading] = useState(false);
    const [candidateName, setCandidateName] = useState('');
    const [certOpen, setCertOpen] = useState(false);

    const [formData, setFormData] = useState({
        email: '',
        mobile: '',
        certifications: [],
        recommend: '',
        rating: 0,
        learned: '',
        suggestions: ''
    });


    const [hoverRating, setHoverRating] = useState(0);

    const certifications = [
        'C|EH CERTIFICATION',
        'C|SA CERTIFICATION',
        'C|PENT AI (PENETRATION TESTING)',
        'I am not interested in this certification'
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (certRef.current && !certRef.current.contains(event.target)) {
                setCertOpen(false);
            }
        };

        if (certOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('touchstart', handleClickOutside); // for mobile
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, [certOpen]);


    const showToast = (message, type = 'error') => {
        const bgColor = type === 'error' ? 'bg-red-500' : type === 'warning' ? 'bg-yellow-500' : 'bg-green-500';
        const toast = document.createElement('div');
        toast.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in`;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('animate-slide-out');
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 4000);
    };

    const validateForm = () => {
        if (!formData.email.trim() && !formData.mobile.trim()) {
            showToast('Please enter either email or mobile number');
            return false;
        }
        if (formData.mobile && formData.mobile.length !== 10) {
            showToast('Please enter a valid 10-digit mobile number');
            return false;
        }
        if (formData.certifications.length === 0) {
            showToast('Please select at least one certification');
            return false;
        }
        if (!formData.recommend) {
            showToast('Please select if you would recommend this webinar');
            return false;
        }
        if (formData.rating === 0) {
            showToast('Please provide a rating');
            return false;
        }
        if (!formData.learned.trim()) {
            showToast('Please share what you learned');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);
        try {
            const response = await fetch('https://campus.internshipstudio.com/api/webinars/submit_feedback.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    mobile_number: formData.mobile,
                    certification_interest: formData.certifications,
                    would_recommend: formData.recommend,
                    rating: formData.rating,
                    learned: formData.learned,
                    suggestions: formData.suggestions
                })
            });

            const data = await response.json();

            if (data.success) {
                setCandidateName(data.data.candidate_name);
                showToast('Feedback submitted successfully!', 'success');

                setTimeout(() => {
                    handleDownloadCertificate(data.data.candidate_id, data.data.candidate_name);
                }, 1000);
            } else {
                showToast(data.message || 'Submission failed. Please try again.');
            }
        } catch (error) {
            console.error('Error submitting feedback:', error);
            showToast('Failed to submit feedback. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // const handleDownloadCertificate = async (candidateId, name) => {
    //     setLoading(true);
    //     try {
    //         const response = await fetch(
    //             'https://campus.internshipstudio.com/api/webinars/download_certificate.php',
    //             {
    //                 method: 'POST',
    //                 headers: { 'Content-Type': 'application/json' },
    //                 body: JSON.stringify({ candidate_id: candidateId })
    //             }
    //         );

    //         const data = await response.json();

    //         if (data.success) {
    //             // Open certificate in new tab
    //             window.open(data.certificate_url, '_blank');

    //             setStep('success');
    //             showToast('Certificate download started!', 'success');
    //         } else {
    //             showToast(data.message || 'Failed to download certificate');
    //         }
    //     } catch (error) {
    //         console.error(error);
    //         showToast('Failed to download certificate. Please try again.');
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    //     const handleDownloadCertificate = async (candidateId, name) => {
    //     setLoading(true);
    //     try {
    //         const response = await fetch(
    //             'https://campus.internshipstudio.com/api/webinars/download_certificate.php',
    //             {
    //                 method: 'POST',
    //                 headers: { 'Content-Type': 'application/json' },
    //                 body: JSON.stringify({ candidate_id: candidateId })
    //             }
    //         );

    //         const data = await response.json();

    //         if (data.success) {
    //             // Use location.href instead of window.open
    //             window.location.href = data.certificate_url;

    //             setStep('success');
    //             showToast('Certificate download started!', 'success');
    //         } else {
    //             showToast(data.message || 'Failed to download certificate');
    //         }
    //     } catch (error) {
    //         console.error(error);
    //         showToast('Failed to download certificate. Please try again.');
    //     } finally {
    //         setLoading(false);
    //     }
    // };


    // Updated handleDownloadCertificate function for WebinarFeedback.jsx

    const handleDownloadCertificate = async (candidateId, name) => {
        setLoading(true);
        try {
            // Step 1: Check eligibility and log download
            const response = await fetch(
                'https://campus.internshipstudio.com/api/webinars/download_certificate.php',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ candidate_id: candidateId })
                }
            );

            const data = await response.json();

            if (data.success) {
                // Step 2: Eligible! Trigger actual download from cit2
                const downloadUrl = `https://cit2.internshipstudio.com/download/generate.php?id=${candidateId}`;

                // Open download in new window
                const newWindow = window.open(downloadUrl, '_blank');

                if (!newWindow) {
                    showToast('Please allow popups to download certificate', 'warning');
                } else {
                    setStep('success');
                    showToast('Certificate downloaded!', 'success');
                }
            } else {
                // Not eligible or already downloaded
                showToast(data.message, 'error');
                setLoading(false);
            }
        } catch (error) {
            console.error('Download error:', error);
            showToast('Failed to download certificate. Please try again.');
        } finally {
            setLoading(false);
        }
    };
    const inputBase =
        "w-full text-base px-4 py-4 sm:py-3 rounded-xl " +
        "border-2 border-gray-300 bg-white " +
        "focus:ring-2 focus:ring-blue-500 focus:border-blue-500 " +
        "outline-none";

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 
                px-3 sm:px-6 py-4 sm:py-8 flex items-center">
            <style>{`
                @keyframes slide-in {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slide-out {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
                .animate-slide-in { animation: slide-in 0.3s ease-out; }
                .animate-slide-out { animation: slide-out 0.3s ease-in; }
            `}</style>

            {step === 'form' ? (
                <div className="w-full max-w-2xl mx-auto">
                    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden
                max-h-[95vh] flex flex-col">
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white text-center">
                            <div className="flex items-center gap-3 justify-center mb-2">
                                <Sparkles className="w-8 h-8" />
                                <h1 className="text-xl sm:text-3xl font-bold">Webinar Feedback</h1>
                            </div>
                            <p className="text-blue-100 text-sm sm:text-base">
                                Share your experience and download your certificate
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="p-4 sm:p-8 space-y-5 sm:space-y-6 overflow-y-auto"
                        >
                            {/* Contact Information */}
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200">
                                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <Mail className="w-5 h-5 text-blue-600" />
                                    Contact Information
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Email Address
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="your.email@example.com"
                                                className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg
                                                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                                                         outline-none text-gray-700 bg-white"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Mobile Number
                                        </label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                            <input
                                                type="tel"
                                                value={formData.mobile}
                                                onChange={(e) => {
                                                    const value = e.target.value.replace(/\D/g, '');
                                                    if (value.length <= 10) {
                                                        setFormData({ ...formData, mobile: value });
                                                    }
                                                }}
                                                placeholder="10-digit number"
                                                maxLength="10"
                                                className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg
                                                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                                                         outline-none text-gray-700 bg-white"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-600 mt-2">
                                    * Enter either email or mobile number (or both)
                                </p>
                            </div>

                            {/* Certification Interest */}
                            {/* <div className="relative"> */}
                            <div className="relative" ref={certRef}>

                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Certification Interest <span className="text-red-500">*</span>
                                </label>

                                <button
                                    type="button"
                                    onClick={() => setCertOpen(!certOpen)}
                                    className={`${inputBase} flex justify-between items-center text-left`}
                                >
                                    <span className="text-gray-600 truncate">
                                        {formData.certifications.length
                                            ? formData.certifications.join(', ')
                                            : 'Select certification(s)'}
                                    </span>
                                    <span>▾</span>
                                </button>

                                {certOpen && (
                                    <div className="absolute z-50 mt-2 w-full bg-white border rounded-xl shadow-lg
                    max-h-60 overflow-y-auto">
                                        {certifications.map(cert => (
                                            <label
                                                key={cert}
                                                className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 cursor-pointer"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={formData.certifications.includes(cert)}
                                                    onChange={() => {
                                                        setFormData(prev => ({
                                                            ...prev,
                                                            certifications: prev.certifications.includes(cert)
                                                                ? prev.certifications.filter(c => c !== cert)
                                                                : [...prev.certifications, cert]
                                                        }));
                                                    }}
                                                    // onChange={() => {
                                                    //     setFormData(prev => ({
                                                    //         ...prev,
                                                    //         certifications: prev.certifications.includes(cert)
                                                    //             ? prev.certifications.filter(c => c !== cert)
                                                    //             : [...prev.certifications, cert]
                                                    //     }));

                                                    //     // Close dropdown immediately after selection
                                                    //     setCertOpen(false);
                                                    // }}

                                                    className="w-5 h-5 text-blue-600"
                                                />
                                                <span className="text-sm">{cert}</span>
                                            </label>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Recommend */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Would you recommend this webinar to friends? <span className="text-red-500">*</span>
                                </label>
                                <div className="flex gap-4">
                                    {['Yes', 'No'].map((option) => (
                                        <label key={option} className="flex items-center cursor-pointer">
                                            <input
                                                type="radio"
                                                name="recommend"
                                                value={option}
                                                checked={formData.recommend === option}
                                                onChange={(e) => setFormData({ ...formData, recommend: e.target.value })}
                                                className="w-6 h-6 text-blue-600 border-gray-300 focus:ring-blue-500"
                                            />
                                            <span className="ml-2 text-gray-700 font-medium">{option}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Rating */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2 text-center">
                                    How would you rate this webinar? <span className="text-red-500">*</span>
                                </label>
                                <div className="flex justify-center gap-2 my-4">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, rating: star })}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            className="transform transition-all hover:scale-110 focus:outline-none"
                                        >
                                            <Star
                                                className={`w-8 h-8 sm:w-10 sm:h-10 transition-colors ${star <= (hoverRating || formData.rating)
                                                    ? 'fill-yellow-400 text-yellow-400'
                                                    : 'text-gray-300'
                                                    }`}
                                            />
                                        </button>
                                    ))}
                                </div>
                                {formData.rating > 0 && (
                                    <p className="text-center text-sm text-gray-600">
                                        You rated: {formData.rating} star{formData.rating > 1 ? 's' : ''}
                                    </p>
                                )}
                            </div>

                            {/* What learned */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    What's ONE thing you learned? <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    value={formData.learned}
                                    onChange={(e) => setFormData({ ...formData, learned: e.target.value })}
                                    rows="3"
                                    placeholder="Share your key takeaway from this webinar..."
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg
                                             focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                                             outline-none text-gray-700 bg-white resize-none"
                                />
                            </div>

                            {/* Suggestions */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Any suggestions to improve? (Optional)
                                </label>
                                <textarea
                                    value={formData.suggestions}
                                    onChange={(e) => setFormData({ ...formData, suggestions: e.target.value })}
                                    rows="3"
                                    placeholder="Share your suggestions to help us improve..."
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg
                                             focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                                             outline-none text-gray-700 bg-white resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600
                                         text-white font-bold rounded-xl hover:from-blue-700 hover:to-indigo-700
                                         transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed
                                         text-lg flex items-center justify-center gap-3"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <Award className="w-6 h-6" />
                                        <span>Download Certificate</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="w-full max-w-md mx-auto flex items-center justify-center min-h-[90vh]">
                    <div className="bg-white rounded-3xl shadow-2xl p-10 text-center">
                        <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full
                                      flex items-center justify-center mx-auto mb-6 shadow-lg animate-bounce">
                            <CheckCircle className="w-12 h-12 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-3">
                            Thank You!
                        </h2>
                        <p className="text-gray-600 mb-2">
                            Welcome, <span className="font-semibold text-indigo-600">{candidateName}</span>
                        </p>
                        <p className="text-gray-500 mb-8">
                            Your feedback has been submitted successfully and your certificate has been downloaded.
                        </p>
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                            <p className="text-sm text-gray-600 mb-2">Need help?</p>
                            <a
                                href="mailto:contact@internshipstudio.com"
                                className="text-blue-600 font-bold hover:text-blue-700 break-all"
                            >
                                contact@internshipstudio.com
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WebinarFeedback;