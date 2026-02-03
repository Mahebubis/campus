import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Calendar, Clock, Users, Award, Shield, CheckCircle } from 'lucide-react';
import logo from '/mainLogo.png';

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
        current_status: '',
        student_year: '',
        job_after_graduation: '',
        graduate_looking_job: '',
        graduate_challenge: '',
        professional_interest_reason: '',
        professional_cert_timeline: '',
        career_gap_situation: '',
        career_gap_timeline: '',
        knowledge_level: '',
        cert_awareness: '',
        scholarship_interest: '',
        gender: ''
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

        if (!formData.current_status) {
            newErrors.current_status = 'Please select your current status';
        }

        // Validate conditional fields based on current_status
        if (formData.current_status === 'College student') {
            if (!formData.student_year) newErrors.student_year = 'Please select your year';
            if (!formData.job_after_graduation) newErrors.job_after_graduation = 'Please select an option';
        } else if (formData.current_status === 'Recent graduate/Fresher') {
            if (!formData.graduate_looking_job) newErrors.graduate_looking_job = 'Please select an option';
            if (!formData.graduate_challenge) newErrors.graduate_challenge = 'Please describe your challenge';
        } else if (formData.current_status === 'Working professional') {
            if (!formData.professional_interest_reason) newErrors.professional_interest_reason = 'Please select a reason';
            if (!formData.professional_cert_timeline) newErrors.professional_cert_timeline = 'Please select timeline';
        } else if (formData.current_status === 'Career gap/Other') {
            if (!formData.career_gap_situation) newErrors.career_gap_situation = 'Please select your situation';
            if (!formData.career_gap_timeline) newErrors.career_gap_timeline = 'Please select timeline';
        }

        // Common question validations
        if (!formData.knowledge_level) {
            newErrors.knowledge_level = 'Please select knowledge level';
        }

        if (!formData.cert_awareness) {
            newErrors.cert_awareness = 'Please select an option';
        }

        if (!formData.scholarship_interest) {
            newErrors.scholarship_interest = 'Please select an option';
        }

        if (!formData.gender) {
            newErrors.gender = 'Please select gender';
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


    // Custom Dropdown Component
    // const CustomDropdown = ({ label, name, value, options, error, placeholder = "Select option" }) => {
    const CustomDropdown = ({
        label,
        name,
        value,
        options,
        error,
        placeholder = "Select option",
        direction = "down"   // 🔴 ADD THIS
    }) => {

        const [isOpen, setIsOpen] = useState(false);
        const dropdownRef = React.useRef(null);

        // React.useEffect(() => {
        //     const handleClickOutside = (event) => {
        //         if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        //             setIsOpen(false);
        //         }
        //     };
        //     document.addEventListener('mousedown', handleClickOutside);
        //     return () => document.removeEventListener('mousedown', handleClickOutside);
        // }, []);

        React.useEffect(() => {
            const handleClickOutside = (event) => {
                if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                    setIsOpen(false);
                }
            };
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }, []);

        // const handleSelect = (optionValue) => {
        //     handleChange({ target: { name, value: optionValue } });
        //     setIsOpen(false);
        // };

        const handleSelect = (optionValue) => {
            handleChange({ target: { name, value: optionValue } });
            setIsOpen(false);
        };

        const selectedOption = options.find(opt => opt.value === value);

        return (
            <div className="relative" ref={dropdownRef}>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                    {label}
                </label>
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${error ? 'border-red-500' : 'border-green-500/30'
                        } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-left flex items-center justify-between`}
                >
                    <span className={value ? 'text-white' : 'text-gray-500'}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                    <svg
                        className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>

                {/* {isOpen && (
                    <div className="absolute z-[50] w-full mt-1 bg-gray-800/95 backdrop-blur-md border border-green-500/30 rounded-lg shadow-2xl max-h-60 overflow-y-auto"> */}
                {/* {isOpen && (
                    <div
                        className={`absolute z-[50] w-full bg-gray-800/95 backdrop-blur-md border border-green-500/30 rounded-lg shadow-2xl max-h-60 overflow-y-auto
    ${direction === "up" ? "bottom-full mb-1" : "top-full mt-1"}`}
                    > */}
                {isOpen && (
                    <div
                        className={`absolute z-[50] w-full bg-gray-800/95 backdrop-blur-md border border-green-500/30 rounded-lg shadow-2xl max-h-60 overflow-y-auto
    ${direction === "up" ? `${name === "scholarship_interest" ? 'bottom-[calc(100%-30px)]' : 'bottom-[calc(100%-16px)]'}` : "top-full mt-1"}`}
                    >


                        {options.map((option, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => handleSelect(option.value)}
                                className={`w-full px-3 py-2.5 text-sm text-left hover:bg-green-500/20 transition-all flex items-start gap-2 ${value === option.value ? 'bg-green-500/30 text-green-400' : 'text-gray-300'
                                    }`}
                            >
                                <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${value === option.value ? 'bg-green-400' : 'bg-gray-500'
                                    }`}></span>
                                <span className="flex-1">{option.label}</span>
                            </button>
                        ))}
                    </div>
                )}
                {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
            </div>
        );
    };

    // const renderConditionalDropdowns = () => {
    //     switch (formData.current_status) {
    //         case 'College student':
    //             return (
    //                 <>
    //                     <div className="col-span-1 mt-4">
    //                         <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
    //                             Which year are you in? *
    //                         </label>
    //                         <select
    //                             name="student_year"
    //                             value={formData.student_year}
    //                             onChange={handleChange}
    //                             className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.student_year ? 'border-red-500' : 'border-green-500/30'} rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
    //                         >
    //                             <option value="" className="bg-gray-800">Select year</option>
    //                             <option value="1st year" className="bg-gray-800">1st year</option>
    //                             <option value="2nd year" className="bg-gray-800">2nd year</option>
    //                             <option value="3rd year" className="bg-gray-800">3rd year</option>
    //                             <option value="Final year" className="bg-gray-800">Final year</option>
    //                         </select>
    //                         {errors.student_year && <p className="text-red-400 text-xs mt-1">{errors.student_year}</p>}
    //                     </div>
    //                     <div className="col-span-1">
    //                         <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
    //                             Are you planning to look for jobs after graduation? *
    //                         </label>
    //                         <select
    //                             name="job_after_graduation"
    //                             value={formData.job_after_graduation}
    //                             onChange={handleChange}
    //                             className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.job_after_graduation ? 'border-red-500' : 'border-green-500/30'} rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
    //                         >
    //                             <option value="" className="bg-gray-800">Select option</option>
    //                             <option value="Yes, actively preparing for placements" className="bg-gray-800">Yes, actively preparing for placements</option>
    //                             <option value="Yes, but will pursue higher studies first" className="bg-gray-800">Yes, but will pursue higher studies first</option>
    //                             <option value="Not sure yet" className="bg-gray-800">Not sure yet</option>
    //                             <option value="No, have other plans" className="bg-gray-800">No, have other plans</option>
    //                         </select>
    //                         {errors.job_after_graduation && <p className="text-red-400 text-xs mt-1">{errors.job_after_graduation}</p>}
    //                     </div>
    //                 </>
    //             );

    //         case 'Recent graduate/Fresher':
    //             return (
    //                 <>
    //                     <div className="col-span-1 mt-4">
    //                         <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
    //                             Are you currently looking for a job? *
    //                         </label>
    //                         <select
    //                             name="graduate_looking_job"
    //                             value={formData.graduate_looking_job}
    //                             onChange={handleChange}
    //                             className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.graduate_looking_job ? 'border-red-500' : 'border-green-500/30'} rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
    //                         >
    //                             <option value="" className="bg-gray-800">Select option</option>
    //                             <option value="Yes, actively applying and need skills urgently" className="bg-gray-800">Yes, actively applying and need skills urgently</option>
    //                             <option value="Yes, but prepare first before applying" className="bg-gray-800">Yes, but prepare first before applying</option>
    //                             <option value="Just started exploring job market" className="bg-gray-800">Just started exploring job market</option>
    //                             <option value="Not actively looking yet" className="bg-gray-800">Not actively looking yet</option>
    //                         </select>
    //                         {errors.graduate_looking_job && <p className="text-red-400 text-xs mt-1">{errors.graduate_looking_job}</p>}
    //                     </div>
    //                     <div className="col-span-1">
    //                         <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
    //                             What is your biggest challenge in getting a job? *
    //                         </label>
    //                         <input
    //                             type="text"
    //                             name="graduate_challenge"
    //                             value={formData.graduate_challenge}
    //                             onChange={handleChange}
    //                             placeholder="e.g., Lack of experience, skills gap, etc."
    //                             className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.graduate_challenge ? 'border-red-500' : 'border-green-500/30'} rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all placeholder-gray-500`}
    //                         />
    //                         {errors.graduate_challenge && <p className="text-red-400 text-xs mt-1">{errors.graduate_challenge}</p>}
    //                     </div>
    //                 </>
    //             );

    //         case 'Working professional':
    //             return (
    //                 <>
    //                     <div className="col-span-1 mt-4">
    //                         <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
    //                             Why are you interested in cybersecurity? *
    //                         </label>
    //                         <select
    //                             name="professional_interest_reason"
    //                             value={formData.professional_interest_reason}
    //                             onChange={handleChange}
    //                             className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.professional_interest_reason ? 'border-red-500' : 'border-green-500/30'} rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
    //                         >
    //                             <option value="" className="bg-gray-800">Select reason</option>
    //                             <option value="Want to switch my career to cybersecurity (urgent)" className="bg-gray-800">Want to switch my career to cybersecurity (urgent)</option>
    //                             <option value="Current job not satisfying, looking for change" className="bg-gray-800">Current job not satisfying, looking for change</option>
    //                             <option value="Want to upskill in current cybersecurity role" className="bg-gray-800">Want to upskill in current cybersecurity role</option>
    //                             <option value="Just exploring options for future" className="bg-gray-800">Just exploring options for future</option>
    //                         </select>
    //                         {errors.professional_interest_reason && <p className="text-red-400 text-xs mt-1">{errors.professional_interest_reason}</p>}
    //                     </div>
    //                     <div className="col-span-1">
    //                         <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
    //                             How soon can you start a certification course? *
    //                         </label>
    //                         <select
    //                             name="professional_cert_timeline"
    //                             value={formData.professional_cert_timeline}
    //                             onChange={handleChange}
    //                             className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.professional_cert_timeline ? 'border-red-500' : 'border-green-500/30'} rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
    //                         >
    //                             <option value="" className="bg-gray-800">Select timeline</option>
    //                             <option value="Immediately (within 1 month)" className="bg-gray-800">Immediately (within 1 month)</option>
    //                             <option value="In 1-3 months" className="bg-gray-800">In 1-3 months</option>
    //                             <option value="In 3-6 months" className="bg-gray-800">In 3-6 months</option>
    //                             <option value="Not sure, just exploring" className="bg-gray-800">Not sure, just exploring</option>
    //                         </select>
    //                         {errors.professional_cert_timeline && <p className="text-red-400 text-xs mt-1">{errors.professional_cert_timeline}</p>}
    //                     </div>
    //                 </>
    //             );

    //         case 'Career gap/Other':
    //             return (
    //                 <>
    //                     <div className="col-span-1">
    //                         <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
    //                             What is your current situation? *
    //                         </label>
    //                         <select
    //                             name="career_gap_situation"
    //                             value={formData.career_gap_situation}
    //                             onChange={handleChange}
    //                             className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.career_gap_situation ? 'border-red-500' : 'border-green-500/30'} rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
    //                         >
    //                             <option value="" className="bg-gray-800">Select situation</option>
    //                             <option value="Career gap, want to restart with new skills" className="bg-gray-800">Career gap, want to restart with new skills</option>
    //                             <option value="Never worked, looking to enter job market" className="bg-gray-800">Never worked, looking to enter job market</option>
    //                             <option value="Homemaker/Other, looking for remote opportunities" className="bg-gray-800">Homemaker/Other, looking for remote opportunities</option>
    //                             <option value="Just exploring, no immediate plans" className="bg-gray-800">Just exploring, no immediate plans</option>
    //                         </select>
    //                         {errors.career_gap_situation && <p className="text-red-400 text-xs mt-1">{errors.career_gap_situation}</p>}
    //                     </div>
    //                     <div className="col-span-1">
    //                         <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
    //                             How soon do you want to start learning? *
    //                         </label>
    //                         <select
    //                             name="career_gap_timeline"
    //                             value={formData.career_gap_timeline}
    //                             onChange={handleChange}
    //                             className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.career_gap_timeline ? 'border-red-500' : 'border-green-500/30'} rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
    //                         >
    //                             <option value="" className="bg-gray-800">Select timeline</option>
    //                             <option value="Immediately" className="bg-gray-800">Immediately</option>
    //                             <option value="Within 1-3 months" className="bg-gray-800">Within 1-3 months</option>
    //                             <option value="After 3 months" className="bg-gray-800">After 3 months</option>
    //                             <option value="Just gathering information" className="bg-gray-800">Just gathering information</option>
    //                         </select>
    //                         {errors.career_gap_timeline && <p className="text-red-400 text-xs mt-1">{errors.career_gap_timeline}</p>}
    //                     </div>
    //                 </>
    //             );

    //         default:
    //             return null;
    //     }
    // };

    const renderConditionalDropdowns = () => {
        switch (formData.current_status) {
            case 'College student':
                return (
                    <>
                        <div className="col-span-1 mt-4">
                            <CustomDropdown
                                label="Which year are you in? *"
                                name="student_year"
                                value={formData.student_year}
                                options={[
                                    { value: '1st year', label: '1st year' },
                                    { value: '2nd year', label: '2nd year' },
                                    { value: '3rd year', label: '3rd year' },
                                    { value: 'Final year', label: 'Final year' }
                                ]}
                                error={errors.student_year}
                                placeholder="Select year"
                            />
                        </div>
                        <div className="col-span-1">
                            <CustomDropdown
                                label="Are you planning to look for jobs after graduation? *"
                                name="job_after_graduation"
                                value={formData.job_after_graduation}
                                options={[
                                    { value: 'Yes, actively preparing for placements', label: 'Yes, actively preparing for placements' },
                                    { value: 'Yes, but will pursue higher studies first', label: 'Yes, but will pursue higher studies first' },
                                    { value: 'Not sure yet', label: 'Not sure yet' },
                                    { value: 'No, have other plans', label: 'No, have other plans' }
                                ]}
                                error={errors.job_after_graduation}
                                placeholder="Select option"
                            />
                        </div>
                    </>
                );

            case 'Recent graduate/Fresher':
                return (
                    <>
                        <div className="col-span-1 mt-4">
                            <CustomDropdown
                                label="Are you currently looking for a job? *"
                                name="graduate_looking_job"
                                value={formData.graduate_looking_job}
                                options={[
                                    { value: 'Yes, actively applying and need skills urgently', label: 'Yes, actively applying and need skills urgently' },
                                    { value: 'Yes, but prepare first before applying', label: 'Yes, but prepare first before applying' },
                                    { value: 'Just started exploring job market', label: 'Just started exploring job market' },
                                    { value: 'Not actively looking yet', label: 'Not actively looking yet' }
                                ]}
                                error={errors.graduate_looking_job}
                                placeholder="Select option"
                            />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                What is your biggest challenge in getting a job? *
                            </label>
                            <input
                                type="text"
                                name="graduate_challenge"
                                value={formData.graduate_challenge}
                                onChange={handleChange}
                                placeholder="e.g., Lack of experience, skills gap, etc."
                                className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.graduate_challenge ? 'border-red-500' : 'border-green-500/30'} rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all placeholder-gray-500`}
                            />
                            {errors.graduate_challenge && <p className="text-red-400 text-xs mt-1">{errors.graduate_challenge}</p>}
                        </div>
                    </>
                );

            case 'Working professional':
                return (
                    <>
                        <div className="col-span-1 mt-4">
                            <CustomDropdown
                                label="Why are you interested in cybersecurity? *"
                                name="professional_interest_reason"
                                value={formData.professional_interest_reason}
                                options={[
                                    { value: 'Want to switch my career to cybersecurity (urgent)', label: 'Want to switch my career to cybersecurity (urgent)' },
                                    { value: 'Current job not satisfying, looking for change', label: 'Current job not satisfying, looking for change' },
                                    { value: 'Want to upskill in current cybersecurity role', label: 'Want to upskill in current cybersecurity role' },
                                    { value: 'Just exploring options for future', label: 'Just exploring options for future' }
                                ]}
                                error={errors.professional_interest_reason}
                                placeholder="Select reason"
                            />
                        </div>
                        <div className="col-span-1">
                            <CustomDropdown
                                label="How soon can you start a certification course? *"
                                name="professional_cert_timeline"
                                value={formData.professional_cert_timeline}
                                options={[
                                    { value: 'Immediately (within 1 month)', label: 'Immediately (within 1 month)' },
                                    { value: 'In 1-3 months', label: 'In 1-3 months' },
                                    { value: 'In 3-6 months', label: 'In 3-6 months' },
                                    { value: 'Not sure, just exploring', label: 'Not sure, just exploring' }
                                ]}
                                error={errors.professional_cert_timeline}
                                placeholder="Select timeline"
                            />
                        </div>
                    </>
                );

            case 'Career gap/Other':
                return (
                    <>
                        <div className="col-span-1">
                            <CustomDropdown
                                label="What is your current situation? *"
                                name="career_gap_situation"
                                value={formData.career_gap_situation}
                                options={[
                                    { value: 'Career gap, want to restart with new skills', label: 'Career gap, want to restart with new skills' },
                                    { value: 'Never worked, looking to enter job market', label: 'Never worked, looking to enter job market' },
                                    { value: 'Homemaker/Other, looking for remote opportunities', label: 'Homemaker/Other, looking for remote opportunities' },
                                    { value: 'Just exploring, no immediate plans', label: 'Just exploring, no immediate plans' }
                                ]}
                                error={errors.career_gap_situation}
                                placeholder="Select situation"
                            />
                        </div>
                        <div className="col-span-1">
                            <CustomDropdown
                                label="How soon do you want to start learning? *"
                                name="career_gap_timeline"
                                value={formData.career_gap_timeline}
                                options={[
                                    { value: 'Immediately', label: 'Immediately' },
                                    { value: 'Within 1-3 months', label: 'Within 1-3 months' },
                                    { value: 'After 3 months', label: 'After 3 months' },
                                    { value: 'Just gathering information', label: 'Just gathering information' }
                                ]}
                                error={errors.career_gap_timeline}
                                placeholder="Select timeline"
                            />
                        </div>
                    </>
                );

            default:
                return null;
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
                    {/* <div className="flex justify-start w-36 sm:w-fit"> */}
                    {/* <div className="flex justify-center sm:justify-start mx-auto sm:mx-0 w-36 sm:w-fit"> */}

                    {/* <img
                            src={logo}
                            alt="Pratibha Skill Development Centre"
                            className="h-16 sm:h-12 md:h-12 w-auto object-contain"
                        />
                    </div> */}

                    <div className="flex justify-between items-center w-full">
                        <img
                            src={logo}
                            alt="Pratibha Skill Development Centre"
                            className="h-14 sm:h-12 md:h-12 w-auto object-contain"
                        />

                        {/* Mobile-only logos */}
                        <div className="flex sm:hidden gap-2 items-center">
                            <img className="h-4" src="/img1.png" />
                            <img className="h-6" src="/img2.png" />
                        </div>
                    </div>

                </header>
            </div>
            <div className="max-w-7xl mx-auto relative z-10 pb-4">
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

                                <div>
                                    {/* <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                                    Gender *
                                                </label> */}
                                    {/* <select
                                                    name="gender"
                                                    value={formData.gender}
                                                    onChange={handleChange}
                                                    className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.gender ? 'border-red-500' : 'border-green-500/30'
                                                        } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
                                                >
                                                    <option value="" className="bg-gray-800">Select gender</option>
                                                    <option value="Male" className="bg-gray-800">Male</option>
                                                    <option value="Female" className="bg-gray-800">Female</option>
                                                    <option value="Other" className="bg-gray-800">Other</option>
                                                    <option value="Prefer not to say" className="bg-gray-800">Prefer not to say</option>
                                                </select> */}
                                    <CustomDropdown
                                        label="Gender *"
                                        name="gender"
                                        value={formData.gender}
                                        options={[
                                            { value: 'Male', label: 'Male' },
                                            { value: 'Female', label: 'Female' },
                                            { value: 'Other', label: 'Other' },
                                            { value: 'Prefer not to say', label: 'Prefer not to say' }
                                        ]}
                                        error={errors.gender}
                                        placeholder="Select gender"
                                    />
                                    {errors.gender && (
                                        <p className="text-red-400 text-xs mt-1">{errors.gender}</p>
                                    )}
                                </div>

                                {/* Current Status */}
                                {/* <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                        What is your current status? *
                                    </label>
                                    <select
                                        name="current_status"
                                        value={formData.current_status}
                                        onChange={handleChange}
                                        className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.current_status ? 'border-red-500' : 'border-green-500/30'} rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
                                    >
                                        <option value="" className="bg-gray-800">Select your status</option>
                                        <option value="College student" className="bg-gray-800">College student</option>
                                        <option value="Recent graduate/Fresher" className="bg-gray-800">Recent graduate/Fresher</option>
                                        <option value="Working professional" className="bg-gray-800">Working professional</option>
                                        <option value="Career gap/Other" className="bg-gray-800">Career gap/Other</option>
                                    </select>
                                    {errors.current_status && <p className="text-red-400 text-xs mt-1">{errors.current_status}</p>}
                                </div> */}
                                <CustomDropdown
                                    label="What is your current status? *"
                                    name="current_status"
                                    value={formData.current_status}
                                    options={[
                                        { value: 'College student', label: 'College student' },
                                        { value: 'Recent graduate/Fresher', label: 'Recent graduate/Fresher' },
                                        { value: 'Working professional', label: 'Working professional' },
                                        { value: 'Career gap/Other', label: 'Career gap/Other' }
                                    ]}
                                    error={errors.current_status}
                                    placeholder="Select your status"
                                    direction="up"   // 🔴 ADD
                                />

                                {/* Conditional Status-based Questions */}
                                {formData.current_status && (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                        {renderConditionalDropdowns()}
                                    </div>
                                )}

                                {/* Common Questions - Show only when status is selected */}
                                {formData.current_status && (
                                    <>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                            <div>
                                                {/* <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                                    How much do you know about ethical hacking/cybersecurity? *
                                                </label> */}
                                                {/* <select
                                                    name="knowledge_level"
                                                    value={formData.knowledge_level}
                                                    onChange={handleChange}
                                                    className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.knowledge_level ? 'border-red-500' : 'border-green-500/30'
                                                        } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
                                                >
                                                    <option value="" className="bg-gray-800">Select level</option>
                                                    <option value="Good understanding, want professional training now" className="bg-gray-800">
                                                        Good understanding, want professional training now
                                                    </option>
                                                    <option value="Basic understanding, want to learn properly" className="bg-gray-800">
                                                        Basic understanding, want to learn properly
                                                    </option>
                                                    <option value="Heard about it, but don't know much" className="bg-gray-800">
                                                        Heard about it, but don't know much
                                                    </option>
                                                    <option value="Complete beginner, no knowledge" className="bg-gray-800">
                                                        Complete beginner, no knowledge
                                                    </option>
                                                </select> */}
                                                <CustomDropdown
                                                    label="How much do you know about ethical hacking/cybersecurity? *"
                                                    name="knowledge_level"
                                                    value={formData.knowledge_level}
                                                    options={[
                                                        { value: 'Good understanding, want professional training now', label: 'Good understanding, want professional training now' },
                                                        { value: 'Basic understanding, want to learn properly', label: 'Basic understanding, want to learn properly' },
                                                        { value: "Heard about it, but don't know much", label: "Heard about it, but don't know much" },
                                                        { value: 'Complete beginner, no knowledge', label: 'Complete beginner, no knowledge' }
                                                    ]}
                                                    error={errors.knowledge_level}
                                                    placeholder="Select level"
                                                />
                                                {errors.knowledge_level && (
                                                    <p className="text-red-400 text-xs mt-1">{errors.knowledge_level}</p>
                                                )}
                                            </div>

                                            <div>
                                                {/* <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                                    Are you aware of cybersecurity certifications? *
                                                </label> */}
                                                {/* <select
                                                    name="cert_awareness"
                                                    value={formData.cert_awareness}
                                                    onChange={handleChange}
                                                    className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.cert_awareness ? 'border-red-500' : 'border-green-500/30'
                                                        } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
                                                >
                                                    <option value="" className="bg-gray-800">Select option</option>
                                                    <option value="Yes, I know these and want to pursue them" className="bg-gray-800">
                                                        Yes, I know these and want to pursue them
                                                    </option>
                                                    <option value="Yes, heard about them, want to know more" className="bg-gray-800">
                                                        Yes, heard about them, want to know more
                                                    </option>
                                                    <option value="No, not aware of certifications" className="bg-gray-800">
                                                        No, not aware of certifications
                                                    </option>
                                                    <option value="Already have one of these certifications" className="bg-gray-800">
                                                        Already have one of these certifications
                                                    </option>
                                                </select> */}

                                                <CustomDropdown
                                                    label="Are you aware of cybersecurity certifications? *"
                                                    name="cert_awareness"
                                                    value={formData.cert_awareness}
                                                    options={[
                                                        { value: 'Yes, I know these and want to pursue them', label: 'Yes, I know these and want to pursue them' },
                                                        { value: 'Yes, heard about them, want to know more', label: 'Yes, heard about them, want to know more' },
                                                        { value: 'No, not aware of certifications', label: 'No, not aware of certifications' },
                                                        { value: 'Already have one of these certifications', label: 'Already have one of these certifications' }
                                                    ]}
                                                    error={errors.cert_awareness}
                                                    placeholder="Select option"
                                                />
                                                {errors.cert_awareness && (
                                                    <p className="text-red-400 text-xs mt-1">{errors.cert_awareness}</p>
                                                )}
                                            </div>
                                        </div>

                                        {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"> */}
                                        <div>
                                            {/* <label className="block text-xs font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">
                                                    Interested in scholarship opportunities? *
                                                </label> */}
                                            {/* <select
                                                    name="scholarship_interest"
                                                    value={formData.scholarship_interest}
                                                    onChange={handleChange}
                                                    className={`w-full px-3 py-2.5 text-sm bg-gray-800/50 text-white border ${errors.scholarship_interest ? 'border-red-500' : 'border-green-500/30'
                                                        } rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all`}
                                                >
                                                    <option value="" className="bg-gray-800">Select option</option>
                                                    <option value="Yes, very interested! I need scholarship to enroll" className="bg-gray-800">
                                                        Yes, very interested! I need scholarship to enroll
                                                    </option>
                                                    <option value="Yes, interested but can pay partially" className="bg-gray-800">
                                                        Yes, interested but can pay partially
                                                    </option>
                                                    <option value="Maybe, want to know cost first" className="bg-gray-800">
                                                        Maybe, want to know cost first
                                                    </option>
                                                    <option value="No, can afford full fees" className="bg-gray-800">
                                                        No, can afford full fees
                                                    </option>
                                                    <option value="Not interested in certifications right now" className="bg-gray-800">
                                                        Not interested in certifications right now
                                                    </option>
                                                </select> */}
                                            {/* <CustomDropdown
                                                label="Interested in scholarship opportunities? *"
                                                name="scholarship_interest"
                                                value={formData.scholarship_interest}
                                                options={[
                                                    { value: 'Yes, very interested! I need scholarship to enroll', label: 'Yes, very interested! I need scholarship to enroll' },
                                                    { value: 'Yes, interested but can pay partially', label: 'Yes, interested but can pay partially' },
                                                    { value: 'Maybe, want to know cost first', label: 'Maybe, want to know cost first' },
                                                    { value: 'No, can afford full fees', label: 'No, can afford full fees' },
                                                    { value: 'Not interested in certifications right now', label: 'Not interested in certifications right now' }
                                                ]}
                                                error={errors.scholarship_interest}
                                                placeholder="Select option"
                                            /> */}
                                            <CustomDropdown
                                                label="Interested in scholarship opportunities? *"
                                                name="scholarship_interest"
                                                value={formData.scholarship_interest}
                                                options={[
                                                    { value: 'Yes, very interested! I need scholarship to enroll', label: 'Yes, very interested! I need scholarship to enroll' },
                                                    { value: 'Yes, interested but can pay partially', label: 'Yes, interested but can pay partially' },
                                                    { value: 'Maybe, want to know cost first', label: 'Maybe, want to know cost first' },
                                                    { value: 'No, can afford full fees', label: 'No, can afford full fees' },
                                                    { value: 'Not interested in certifications right now', label: 'Not interested in certifications right now' }
                                                ]}
                                                error={errors.scholarship_interest}
                                                placeholder="Select option"
                                                direction="up"      // 🔴 ADD THIS
                                            />

                                            {errors.scholarship_interest && (
                                                <p className="text-red-400 text-xs mt-1">{errors.scholarship_interest}</p>
                                            )}
                                        </div>


                                        {/* </div> */}
                                    </>
                                )}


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
                    {/* <div className="lg:col-span-2"> */}
                    <div className="lg:col-span-2">

                        {/* <div className="bg-gray-800/40 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-2xl border border-green-500/20 h-full"> */}
                        <div className="bg-gray-800/40 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-2xl border border-green-500/20 h-full flex flex-col">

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
                                        <p className="text-sm font-bold text-white">24th Jan, 2026</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0 border border-green-500/30">
                                        <Clock className="w-5 h-5 text-green-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Time</h3>
                                        <p className="text-sm font-bold text-white">11:00 AM - 12:00 PM</p>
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
                            {/* <div className='flex justify-between mt-12 mb-12 items-end h-[5%] sm:h-[25%]'> */}
                            {/* <div className="flex justify-between items-end mt-auto pt-6">

                                <img className='w-[45%] h-5 sm:w-[50%] sm:h-8' src='/img1.png' />
                                <img className='w-[45%] h-6 sm:w-fit sm:h-14' src='/img2.png' />

                            </div> */}
                            <div className="hidden sm:flex justify-between items-end mt-auto pt-6">
                                <img className='w-[50%] h-8' src='/img1.png' />
                                <img className='w-fit h-14' src='/img2.png' />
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