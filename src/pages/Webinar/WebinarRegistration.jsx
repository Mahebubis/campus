// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Eye, EyeOff, Calendar, Clock, Users, Award, Shield, Lock, FileText, Upload, CheckCircle } from 'lucide-react';
// import ThankYouModal from './ThankYouModal';
// import WebinarThankYou from './WebinarThankYou';


// const WebinarRegistration = () => {
//     const navigate = useNavigate();
//     const [formData, setFormData] = useState({
//         email: '',
//         mobile_number: '',
//         first_name: '',
//         last_name: '',
//         password: '',
//         confirm_password: '',
//         availability: '',
//         reason: '',
//         interest: '',
//         familiar: '',
//     });

//     const [showPassword, setShowPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//     const [errors, setErrors] = useState({});
//     const [isLoading, setIsLoading] = useState(false);


//     const validateForm = () => {
//         const newErrors = {};

//         if (!formData.email) {
//             newErrors.email = 'Email is required';
//         } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//             newErrors.email = 'Invalid email format';
//         }

//         if (!formData.mobile_number) {
//             newErrors.mobile_number = 'Mobile number is required';
//         } else if (!/^\d{10}$/.test(formData.mobile_number)) {
//             newErrors.mobile_number = 'Mobile number must be 10 digits';
//         }

//         if (!formData.first_name) {
//             newErrors.first_name = 'First name is required';
//         }

//         if (!formData.last_name) {
//             newErrors.last_name = 'Last name is required';
//         }

//         if (!formData.password) {
//             newErrors.password = 'Password is required';
//         } else if (formData.password.length < 6) {
//             newErrors.password = 'Password must be at least 6 characters';
//         }

//         if (!formData.confirm_password) {
//             newErrors.confirm_password = 'Please confirm your password';
//         } else if (formData.password !== formData.confirm_password) {
//             newErrors.confirm_password = 'Passwords do not match';
//         }

//         if (!formData.availability) {
//             newErrors.availability = 'Please select your availability';
//         }

//         if (!formData.reason) {
//             newErrors.reason = 'Please select a reason';
//         }

//         if (!formData.interest) {
//             newErrors.interest = 'Please select interested area';
//         }

//         if (!formData.familiar) {
//             newErrors.familiar = 'Please select domain familiarity';
//         }

//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const showToast = (message, type = 'success') => {
//         const toast = document.createElement('div');
//         toast.className = `fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${type === 'success' ? 'bg-green-500' : 'bg-red-500'
//             } text-white font-medium max-w-md w-11/12 text-center text-sm`;
//         toast.textContent = message;
//         document.body.appendChild(toast);

//         setTimeout(() => {
//             toast.style.opacity = '0';
//             setTimeout(() => document.body.removeChild(toast), 300);
//         }, 3000);
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         if (!validateForm()) {
//             showToast('Please fill all required fields correctly', 'error');
//             return;
//         }

//         setIsLoading(true);

//         try {
//             const response = await fetch('https://campus.internshipstudio.com/api/webinars/webinar_registration.php', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify(formData)
//             });


//             const data = await response.json();

//             // if (data.success) {
//             //     showToast('Successfully enrolled in the webinar!', 'success');
//             //     setShowThankYou(true);
//             // }
//             // else {
//             //     showToast(data.message || 'Registration failed', 'error');
//             // }


//             if (data.success) {
//                 showToast('Successfully enrolled in the webinar!', 'success');
//                 // Navigate to thank you page with registration data
//                 navigate('/thank-you', {
//                     // state: { registrationData: data.data }
//                     state: {
//                         registrationData: data.data,
//                         is_present: data.data?.exist_user
//                     }
//                 });
//             }
//             if (data.success === false) {
//                 showToast(data?.message || 'something went wrong', 'error');
//             }
//         } catch (error) {
//             showToast('Network error. Please try again.', 'error');
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({
//             ...prev,
//             [name]: value
//         }));
//         if (errors[name]) {
//             setErrors(prev => ({
//                 ...prev,
//                 [name]: ''
//             }));
//         }
//     };


//     const handleResumeUpload = async () => {
//         if (!selectedFile || !registrationData?.registration_id) {
//             showToast('Missing resume or registration id', 'error');
//             return;
//         }

//         setUploadingResume(true);

//         try {
//             const formData = new FormData();
//             formData.append('resume', selectedFile);
//             formData.append('registration_id', registrationData.registration_id);

//             const response = await fetch(
//                 'https://campus.internshipstudio.com/api/webinars/upload_resume.php',
//                 {
//                     method: 'POST',
//                     body: formData,
//                 }
//             );

//             const data = await response.json();

//             if (data.success) {
//                 showToast('Resume uploaded successfully!', 'success');
//                 setShowResumeUpload(false);
//                 setShowThankYou(true);
//                 setSelectedFile(null);
//             } else {
//                 showToast(data.message || 'Upload failed', 'error');
//             }
//         } catch (error) {
//             showToast('Network error. Please try again.', 'error');
//         } finally {
//             setUploadingResume(false);
//         }
//     };


//     const handleFileChange = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             // Validate file type
//             const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
//             if (!allowedTypes.includes(file.type)) {
//                 showToast('Please upload PDF, DOC, or DOCX file only', 'error');
//                 return;
//             }
//             // Validate file size (15MB)
//             if (file.size > 15 * 1024 * 1024) {
//                 showToast('File size should not exceed 15 MB', 'error');
//                 return;
//             }
//             setSelectedFile(file);
//         }
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-3 sm:py-4 px-3 sm:px-4 relative overflow-hidden">
//             {/* Animated Background Elements */}
//             <div className="absolute inset-0 overflow-hidden pointer-events-none">
//                 <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>
//                 <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
//                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-600/5 rounded-full blur-3xl"></div>
//             </div>

//             <div className="max-w-5xl mx-auto relative z-10">
//                 {/* Compact Banner - Ethical Hacking Theme */}
//                 <div className="bg-gradient-to-r from-gray-900 via-green-900 to-black rounded-xl shadow-2xl mb-3 sm:mb-4 overflow-hidden border border-green-500/30 backdrop-blur-sm">
//                     <div className="px-4 sm:px-6 py-3 sm:py-4">
//                         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//                             {/* Left Side - Title */}
//                             <div className="text-white flex-1">
//                                 <div className="inline-flex items-center gap-1.5 bg-green-500/20 backdrop-blur-sm px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-semibold mb-1.5 sm:mb-2 border border-green-500/50">
//                                     {/* <Lock className="w-3 h-3" /> */}
//                                     {/* FREE ETHICAL HACKING WEBINAR */}
//                                     ✨ FREE WEBINAR
//                                 </div>
//                                 <h1 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 text-green-400">
//                                     {/* Master Ethical Hacking in 2025 */}
//                                     Transform Your Career in 2026
//                                 </h1>
//                                 <p className="text-xs sm:text-sm text-gray-300 hidden sm:block">
//                                     Join industry experts and learn the skills that matter most
//                                 </p>
//                             </div>

//                             {/* Right Side - Info Cards */}
//                             <div className="flex gap-2 sm:gap-3">
//                                 <div className="bg-green-500/10 backdrop-blur-sm rounded-lg px-3 py-2 text-white flex-1 sm:flex-none sm:min-w-[100px] border border-green-500/30">
//                                     <Calendar className="w-4 h-4 mb-0.5" />
//                                     <p className="text-xs opacity-90">Date</p>
//                                     <p className="text-sm sm:text-base font-bold">7th Jan</p>
//                                 </div>
//                                 <div className="bg-green-500/10 backdrop-blur-sm rounded-lg px-3 py-2 text-white flex-1 sm:flex-none sm:min-w-[100px] border border-green-500/30">
//                                     <Clock className="w-4 h-4 mb-0.5" />
//                                     <p className="text-xs opacity-90">Time</p>
//                                     <p className="text-sm sm:text-base font-bold">7 PM IST</p>
//                                 </div>
//                                 {/* <div className="bg-green-500 text-black rounded-lg px-3 py-2 flex-1 sm:flex-none sm:min-w-[130px] hidden sm:block border border-green-400">
//                                     <Award className="w-4 h-4 mb-0.5" />
//                                     <p className="text-xs font-semibold">Free Certificate</p>
//                                 </div> */}
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Compact Registration Form - Dark Theme */}
//                 <div className="bg-gray-900/80 backdrop-blur-md rounded-xl shadow-2xl p-4 sm:p-6 border border-green-500/20">
//                     <div className="text-center mb-4 sm:mb-5">
//                         <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500/20 rounded-full mb-2 border border-green-500/30">
//                             <Shield className="w-6 h-6 text-green-400" />
//                         </div>
//                         <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">
//                             Enroll Now
//                         </h2>
//                         <p className="text-xs sm:text-sm text-gray-400">Secure your spot in this exclusive ethical hacking webinar</p>
//                     </div>

//                     <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
//                         {/* Email & Mobile Number Row */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
//                             <div>
//                                 <label className="block text-xs font-medium text-gray-300 mb-1">
//                                     EMAIL *
//                                 </label>
//                                 <input
//                                     type="email"
//                                     name="email"
//                                     value={formData.email}
//                                     onChange={handleChange}
//                                     placeholder="your.email@example.com"
//                                     className={`w-full px-3 py-2 text-sm bg-gray-800/50 text-white border ${errors.email ? 'border-red-500' : 'border-green-500/30'
//                                         } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none placeholder-gray-500`}
//                                 />
//                                 {errors.email && (
//                                     <p className="text-red-400 text-xs mt-0.5">{errors.email}</p>
//                                 )}
//                             </div>

//                             <div>
//                                 <label className="block text-xs font-medium text-gray-300 mb-1">
//                                     MOBILE NUMBER *
//                                 </label>
//                                 <div className="flex">
//                                     <span className="inline-flex items-center px-2.5 py-2 text-xs border border-r-0 border-green-500/30 bg-gray-800/50 rounded-l-lg text-gray-400 font-medium">
//                                         +91
//                                     </span>
//                                     <input
//                                         type="tel"
//                                         name="mobile_number"
//                                         value={formData.mobile_number}
//                                         onChange={handleChange}
//                                         placeholder="10 digit number"
//                                         maxLength="10"
//                                         className={`flex-1 px-3 py-2 text-sm bg-gray-800/50 text-white border ${errors.mobile_number ? 'border-red-500' : 'border-green-500/30'
//                                             } rounded-r-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none placeholder-gray-500`}
//                                     />
//                                 </div>
//                                 {errors.mobile_number && (
//                                     <p className="text-red-400 text-xs mt-0.5">{errors.mobile_number}</p>
//                                 )}
//                             </div>
//                         </div>

//                         {/* First Name & Last Name Row */}
//                         <div className="grid grid-cols-2 gap-3 sm:gap-4">
//                             <div>
//                                 <label className="block text-xs font-medium text-gray-300 mb-1">
//                                     FIRST NAME *
//                                 </label>
//                                 <input
//                                     type="text"
//                                     name="first_name"
//                                     value={formData.first_name}
//                                     onChange={handleChange}
//                                     placeholder="First name"
//                                     className={`w-full px-3 py-2 text-sm bg-gray-800/50 text-white border ${errors.first_name ? 'border-red-500' : 'border-green-500/30'
//                                         } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none placeholder-gray-500`}
//                                 />
//                                 {errors.first_name && (
//                                     <p className="text-red-400 text-xs mt-0.5">{errors.first_name}</p>
//                                 )}
//                             </div>

//                             <div>
//                                 <label className="block text-xs font-medium text-gray-300 mb-1">
//                                     LAST NAME *
//                                 </label>
//                                 <input
//                                     type="text"
//                                     name="last_name"
//                                     value={formData.last_name}
//                                     onChange={handleChange}
//                                     placeholder="Last name"
//                                     className={`w-full px-3 py-2 text-sm bg-gray-800/50 text-white border ${errors.last_name ? 'border-red-500' : 'border-green-500/30'
//                                         } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none placeholder-gray-500`}
//                                 />
//                                 {errors.last_name && (
//                                     <p className="text-red-400 text-xs mt-0.5">{errors.last_name}</p>
//                                 )}
//                             </div>
//                         </div>

//                         {/* Password & Confirm Password Row */}
//                         <div className="grid grid-cols-2 gap-3 sm:gap-4">
//                             <div>
//                                 <label className="block text-xs font-medium text-gray-300 mb-1">
//                                     PASSWORD *
//                                 </label>
//                                 <div className="relative">
//                                     <input
//                                         type={showPassword ? 'text' : 'password'}
//                                         name="password"
//                                         value={formData.password}
//                                         onChange={handleChange}
//                                         placeholder="Min 6 characters"
//                                         className={`w-full px-3 py-2 text-sm bg-gray-800/50 text-white border ${errors.password ? 'border-red-500' : 'border-green-500/30'
//                                             } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none pr-9 placeholder-gray-500`}
//                                     />
//                                     <button
//                                         type="button"
//                                         onClick={() => setShowPassword(!showPassword)}
//                                         className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-green-400"
//                                     >
//                                         {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//                                     </button>
//                                 </div>
//                                 {errors.password && (
//                                     <p className="text-red-400 text-xs mt-0.5">{errors.password}</p>
//                                 )}
//                             </div>

//                             <div>
//                                 <label className="block text-xs font-medium text-gray-300 mb-1">
//                                     CONFIRM PASSWORD *
//                                 </label>
//                                 <div className="relative">
//                                     <input
//                                         type={showConfirmPassword ? 'text' : 'password'}
//                                         name="confirm_password"
//                                         value={formData.confirm_password}
//                                         onChange={handleChange}
//                                         placeholder="Re-enter password"
//                                         className={`w-full px-3 py-2 text-sm bg-gray-800/50 text-white border ${errors.confirm_password ? 'border-red-500' : 'border-green-500/30'
//                                             } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none pr-9 placeholder-gray-500`}
//                                     />
//                                     <button
//                                         type="button"
//                                         onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                                         className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-green-400"
//                                     >
//                                         {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//                                     </button>
//                                 </div>
//                                 {errors.confirm_password && (
//                                     <p className="text-red-400 text-xs mt-0.5">{errors.confirm_password}</p>
//                                 )}
//                             </div>
//                         </div>

//                         {/* Availability & Reason Row */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
//                             <div>
//                                 <label className="block text-xs font-medium text-gray-300 mb-1">
//                                     AVAILABLE ON 7TH JAN AT 7 PM? *
//                                 </label>
//                                 <select
//                                     name="availability"
//                                     value={formData.availability}
//                                     onChange={handleChange}
//                                     className={`w-full px-3 py-2 text-sm bg-gray-800/50 text-white border ${errors.availability ? 'border-red-500' : 'border-green-500/30'
//                                         } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none`}
//                                 >
//                                     <option value="" className="bg-gray-800">Select</option>
//                                     <option value="yes" className="bg-gray-800">Yes</option>
//                                     <option value="no" className="bg-gray-800">No</option>
//                                     <option value="maybe" className="bg-gray-800">Maybe</option>
//                                 </select>
//                                 {errors.availability && (
//                                     <p className="text-red-400 text-xs mt-0.5">{errors.availability}</p>
//                                 )}
//                             </div>

//                             <div>
//                                 <label className="block text-xs font-medium text-gray-300 mb-1">
//                                     WHY JOIN THIS WEBINAR? *
//                                 </label>
//                                 <select
//                                     name="reason"
//                                     value={formData.reason}
//                                     onChange={handleChange}
//                                     className={`w-full px-3 py-2 text-sm bg-gray-800/50 text-white border ${errors.reason ? 'border-red-500' : 'border-green-500/30'
//                                         } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none`}
//                                 >
//                                     <option value="" className="bg-gray-800">Select reason</option>
//                                     <option value="job_opportunities" className="bg-gray-800">Job Opportunities</option>
//                                     <option value="upskill" className="bg-gray-800">Upskill</option>
//                                     <option value="masses" className="bg-gray-800">Masses</option>
//                                     <option value="other" className="bg-gray-800">Other</option>
//                                 </select>
//                                 {errors.reason && (
//                                     <p className="text-red-400 text-xs mt-0.5">{errors.reason}</p>
//                                 )}
//                             </div>
//                         </div>




//                         {/* Interest & Familiar Row */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
//                             <div>
//                                 <label className="block text-xs font-medium text-gray-300 mb-1">
//                                     Which area are you most interested in learning about during the session? *
//                                 </label>
//                                 <select
//                                     name="interest"
//                                     value={formData.interest}
//                                     onChange={handleChange}
//                                     className={`w-full px-3 py-2 text-sm bg-gray-800/50 text-white border ${errors.interest ? 'border-red-500' : 'border-green-500/30'
//                                         } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none`}
//                                 >
//                                     <option value="" className="bg-gray-800">Select</option>
//                                     <option value="Ethical Hacking / Penetration Testing" className="bg-gray-800">Ethical Hacking / Penetration Testing</option>
//                                     <option value="SOC & Cyber Defense" className="bg-gray-800">SOC & Cyber Defense</option>
//                                     <option value="Cloud & DevSecOps Security" className="bg-gray-800">Cloud & DevSecOps Security</option>
//                                     <option value="Full Stack Development (MERN)" className="bg-gray-800">Full Stack Development (MERN)</option>
//                                     <option value="Not sure yet" className="bg-gray-800">Not sure yet</option>
//                                 </select>
//                                 {errors.interest && (
//                                     <p className="text-red-400 text-xs mt-0.5">{errors.interest}</p>
//                                 )}
//                             </div>

//                             <div>
//                                 <label className="block text-xs font-medium text-gray-300 mb-1">
//                                     How familiar are you with this domain today? *
//                                 </label>
//                                 <select
//                                     name="familiar"
//                                     value={formData.familiar}
//                                     onChange={handleChange}
//                                     className={`w-full px-3 py-2 text-sm bg-gray-800/50 text-white border ${errors.familiar ? 'border-red-500' : 'border-green-500/30'
//                                         } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none`}
//                                 >
//                                     <option value="" className="bg-gray-800">Select</option>
//                                     <option value="Completely new" className="bg-gray-800">Completely new</option>
//                                     <option value="Basic understanding" className="bg-gray-800">Basic understanding</option>
//                                     <option value="Some hands-on experience" className="bg-gray-800">Some hands-on experience</option>
//                                     <option value="Already learning / working in it" className="bg-gray-800">Already learning / working in it</option>
//                                 </select>
//                                 {errors.familiar && (
//                                     <p className="text-red-400 text-xs mt-0.5">{errors.familiar}</p>
//                                 )}
//                             </div>
//                         </div>




//                         {/* Submit Button */}
//                         <button
//                             type="submit"
//                             disabled={isLoading}
//                             className={`w-full bg-gradient-to-r from-green-600 to-emerald-700 text-white font-semibold py-2.5 sm:py-3 text-sm rounded-lg hover:shadow-xl hover:shadow-green-500/50 transform hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 border border-green-500/30 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''
//                                 }`}
//                         >
//                             {isLoading ? (
//                                 <span className="flex items-center justify-center">
//                                     <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24">
//                                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
//                                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
//                                     </svg>
//                                     Enrolling...
//                                 </span>
//                             ) : (
//                                 <span className="flex items-center justify-center gap-2">
//                                     <Lock className="w-4 h-4" />
//                                     Enroll in Ethical Hacking Webinar
//                                 </span>
//                             )}
//                         </button>

//                         {/* Quick Stats */}
//                         <div className="flex items-center justify-center gap-4 text-xs text-gray-400 pt-1">
//                             <div className="flex items-center gap-1">
//                                 <Users className="w-4 h-4 text-green-500" />
//                                 <span>2,500+ Enrolled</span>
//                             </div>
//                             <div className="flex items-center gap-1">
//                                 <Award className="w-4 h-4 text-green-500" />
//                                 <span>Free Certificate</span>
//                             </div>
//                         </div>
//                     </form>
//                 </div>
//             </div>

//         </div>
//     );
// };

// export default WebinarRegistration;






















import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Calendar, Clock, Users, Award, Shield, CheckCircle } from 'lucide-react';
import logo from '/logoth.png'; // Adjust path as needed

const WebinarRegistration = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        mobile_number: '',
        first_name: '',
        last_name: '',
        availability: '',
        reason: '',
        interest: '',
        familiar: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.mobile_number) {
            newErrors.mobile_number = 'Mobile number is required';
        } else if (!/^\d{10}$/.test(formData.mobile_number)) {
            newErrors.mobile_number = 'Mobile number must be 10 digits';
        }

        if (!formData.first_name) {
            newErrors.first_name = 'First name is required';
        }

        if (!formData.last_name) {
            newErrors.last_name = 'Last name is required';
        }

        if (!formData.availability) {
            newErrors.availability = 'Please select your availability';
        }

        if (!formData.reason) {
            newErrors.reason = 'Please select a reason';
        }

        if (!formData.interest) {
            newErrors.interest = 'Please select interested area';
        }

        if (!formData.familiar) {
            newErrors.familiar = 'Please select domain familiarity';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${type === 'success' ? 'bg-green-500' : 'bg-red-500'
            } text-white font-medium max-w-md w-11/12 text-center text-sm`;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 3000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            showToast('Please fill all required fields correctly', 'error');
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch('https://campus.internshipstudio.com/api/webinars/webinar_registration.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (data.success) {
                showToast('Successfully enrolled in the webinar!', 'success');
                navigate('/thank-you', {
                    state: {
                        registrationData: data.data,
                        is_present: data.data?.exist_user
                    }
                });
            }
            if (data.success === false) {
                showToast(data?.message || 'something went wrong', 'error');
            }
        } catch (error) {
            showToast('Network error. Please try again.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 py-4 px-3 sm:px-4 md:px-6 relative overflow-hidden">
            {/* Background decoration */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-600/5 rounded-full blur-3xl"></div>
            </div>

            <div className='w-full'>
                {/* Header */}
                <header className="text-center mb-1 sm:mb-3">
                    {/* Logo Section */}
                    <div className="flex mx-auto sm:mx-0 sm:justify-start w-36 sm:w-fit">

                        <img
                            src={logo}
                            alt="Pratibha Skill Development Centre"
                            className="h-16 sm:h-12 md:h-12 w-auto object-contain"
                        />
                    </div>
                </header>
            </div>
            <div className="max-w-6xl mx-auto relative z-10">

                {/* Banner with Title and Date/Time */}
                <div className="bg-gradient-to-r from-green-900/40 via-emerald-900/40 to-green-900/40 backdrop-blur-sm rounded-2xl shadow-2xl mb-4 sm:mb-6 overflow-hidden border border-green-500/30 p-4 sm:p-6">
                    <div className="flex justify-center gap-4  w-fit mx-auto text-center">
                        {/* Left Side - Title */}
                        <div className="text-white flex-1">
                            <div className="inline-flex items-center gap-1.5 bg-green-500/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold mb-3 border border-green-500/50">
                                ✨ FREE WEBINAR
                            </div>
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-2 text-green-400 leading-tight">
                                The Rising Importance of Cybersecurity in India
                            </h1>
                            <p className="text-sm sm:text-base text-gray-300">
                                Join us for an exclusive online session exploring career opportunities in ethical hacking and cybersecurity
                            </p>
                        </div>

                        {/* Right Side - Date and Time Cards */}
                        
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-5 gap-4 sm:gap-6">
                    {/* Registration Form - Left Side */}
                    <div className="lg:col-span-3">
                        <div className="bg-gray-800/40 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-2xl border border-green-500/20">
                            <div className="text-center mb-5">
                                
                                <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">Enroll Now</h2>
                                <p className="text-sm text-gray-400">Secure your spot in this exclusive ethical hacking webinar</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Email & Mobile */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="your.email@example.com"
                                            className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.email ? 'border-red-500' : 'border-green-500/30'
                                                } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all placeholder-gray-500`}
                                        />
                                        {errors.email && (
                                            <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                            Mobile Number *
                                        </label>
                                        <div className="flex">
                                            <span className="inline-flex items-center px-3 py-2.5 text-sm border border-r-0 border-green-500/30 bg-gray-800/50 rounded-l-lg text-gray-400 font-medium">
                                                +91
                                            </span>
                                            <input
                                                type="tel"
                                                name="mobile_number"
                                                value={formData.mobile_number}
                                                onChange={handleChange}
                                                placeholder="10 digit number"
                                                maxLength="10"
                                                className={`flex-1 px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.mobile_number ? 'border-red-500' : 'border-green-500/30'
                                                    } rounded-r-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all placeholder-gray-500`}
                                            />
                                        </div>
                                        {errors.mobile_number && (
                                            <p className="text-red-400 text-xs mt-1">{errors.mobile_number}</p>
                                        )}
                                    </div>
                                </div>

                                {/* First Name & Last Name */}
                                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                            First Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="first_name"
                                            value={formData.first_name}
                                            onChange={handleChange}
                                            placeholder="First name"
                                            className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.first_name ? 'border-red-500' : 'border-green-500/30'
                                                } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all placeholder-gray-500`}
                                        />
                                        {errors.first_name && (
                                            <p className="text-red-400 text-xs mt-1">{errors.first_name}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                            Last Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="last_name"
                                            value={formData.last_name}
                                            onChange={handleChange}
                                            placeholder="Last name"
                                            className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.last_name ? 'border-red-500' : 'border-green-500/30'
                                                } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all placeholder-gray-500`}
                                        />
                                        {errors.last_name && (
                                            <p className="text-red-400 text-xs mt-1">{errors.last_name}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Availability & Reason */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                            Available on 7th Jan at 7 PM? *
                                        </label>
                                        <select
                                            name="availability"
                                            value={formData.availability}
                                            onChange={handleChange}
                                            className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.availability ? 'border-red-500' : 'border-green-500/30'
                                                } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
                                        >
                                            <option value="" className="bg-gray-800">Select</option>
                                            <option value="yes" className="bg-gray-800">Yes</option>
                                            <option value="no" className="bg-gray-800">No</option>
                                            <option value="maybe" className="bg-gray-800">Maybe</option>
                                        </select>
                                        {errors.availability && (
                                            <p className="text-red-400 text-xs mt-1">{errors.availability}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                            Why join this webinar? *
                                        </label>
                                        <select
                                            name="reason"
                                            value={formData.reason}
                                            onChange={handleChange}
                                            className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.reason ? 'border-red-500' : 'border-green-500/30'
                                                } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
                                        >
                                            <option value="" className="bg-gray-800">Select reason</option>
                                            <option value="job_opportunities" className="bg-gray-800">Job Opportunities</option>
                                            <option value="upskill" className="bg-gray-800">Upskill</option>
                                            <option value="masses" className="bg-gray-800">Masses</option>
                                            <option value="other" className="bg-gray-800">Other</option>
                                        </select>
                                        {errors.reason && (
                                            <p className="text-red-400 text-xs mt-1">{errors.reason}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Interest & Familiar */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                            Area of interest? *
                                        </label>
                                        <select
                                            name="interest"
                                            value={formData.interest}
                                            onChange={handleChange}
                                            className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.interest ? 'border-red-500' : 'border-green-500/30'
                                                } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
                                        >
                                            <option value="" className="bg-gray-800">Select</option>
                                            <option value="Ethical Hacking / Penetration Testing" className="bg-gray-800">Ethical Hacking / Penetration Testing</option>
                                            <option value="SOC & Cyber Defense" className="bg-gray-800">SOC & Cyber Defense</option>
                                            <option value="Cloud & DevSecOps Security" className="bg-gray-800">Cloud & DevSecOps Security</option>
                                            <option value="Full Stack Development (MERN)" className="bg-gray-800">Full Stack Development (MERN)</option>
                                            <option value="Not sure yet" className="bg-gray-800">Not sure yet</option>
                                        </select>
                                        {errors.interest && (
                                            <p className="text-red-400 text-xs mt-1">{errors.interest}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                            How familiar are you? *
                                        </label>
                                        <select
                                            name="familiar"
                                            value={formData.familiar}
                                            onChange={handleChange}
                                            className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.familiar ? 'border-red-500' : 'border-green-500/30'
                                                } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
                                        >
                                            <option value="" className="bg-gray-800">Select</option>
                                            <option value="Completely new" className="bg-gray-800">Completely new</option>
                                            <option value="Basic understanding" className="bg-gray-800">Basic understanding</option>
                                            <option value="Some hands-on experience" className="bg-gray-800">Some hands-on experience</option>
                                            <option value="Already learning / working in it" className="bg-gray-800">Already learning / working in it</option>
                                        </select>
                                        {errors.familiar && (
                                            <p className="text-red-400 text-xs mt-1">{errors.familiar}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className={`w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold py-3 text-sm rounded-lg hover:shadow-xl hover:shadow-green-500/50 transform hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 border border-green-500/30 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''
                                        }`}
                                >
                                    {isLoading ? (
                                        <span className="flex items-center justify-center">
                                            <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            Enrolling...
                                        </span>
                                    ) : (
                                        <span className="flex items-center justify-center gap-2">
                                            <Shield className="w-4 h-4" />
                                            Enroll For Free
                                        </span>
                                    )}
                                </button>

                                
                            </form>
                        </div>
                    </div>

                    {/* Event Info Card - Right Side */}
                    <div className="lg:col-span-2">
                        <div className="bg-gray-800/40 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-2xl border border-green-500/20 h-full">
                            {/* Event Details Grid */}
                            <div className="grid grid-cols-2 gap-3 mb-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0 border border-green-500/30">
                                        <span className="text-lg">👤</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Speaker</h3>
                                        <p className="text-sm font-bold text-green-400">Mr. Tejas Mhaske</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0 border border-green-500/30">
                                        <Calendar className="w-5 h-5 text-green-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Date</h3>
                                        <p className="text-sm font-bold text-white">7th Jan, 2025</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0 border border-green-500/30">
                                        <Clock className="w-5 h-5 text-green-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Time</h3>
                                        <p className="text-sm font-bold text-white">7:00 PM - 8:00 PM</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0 border border-green-500/30">
                                        <span className="text-lg">💻</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Format</h3>
                                        <p className="text-sm font-bold text-white">Online Webinar</p>
                                    </div>
                                </div>
                            </div>

                            {/* Topics Section */}
                            <div className="bg-gray-900/50 rounded-xl p-4 border border-green-500/20">
                                <h3 className="text-sm font-bold text-white mb-3">What You'll Learn</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2 text-sm text-gray-300">
                                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                        Career opportunities in ethical hacking
                                    </li>
                                    <li className="flex items-center gap-2 text-sm text-gray-300">
                                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                        Different cybersecurity career paths
                                    </li>
                                    <li className="flex items-center gap-2 text-sm text-gray-300">
                                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                        Certifications that add real value
                                    </li>
                                    <li className="flex items-center gap-2 text-sm text-gray-300">
                                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                        India's cyber threat landscape
                                    </li>
                                </ul>
                            </div>
                            <div className='flex justify-between mt-12 items-end h-[5%] sm:h-[25%]'>
                                <img className='w-[45%] h-5 sm:w-[50%] sm:h-8' src='/img1.png' />
                                <img className='w-[45%] h-6 sm:w-fit sm:h-14' src='/img2.png' />

                            </div>
                            
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="text-center mt-6 text-xs text-gray-500">
                    <p>&copy; 2025 Pratibha Skill Development Centre × EC-Council</p>
                </footer>
            </div>
        </div>
    );
};

export default WebinarRegistration;