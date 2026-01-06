// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import {
//   CheckCircle,
//   Clock,
//   Upload,
//   MessageCircle,
//   Calendar,
//   FileText,
//   Users,
//   Mail,
//   Video,
//   HelpCircle,
//   X
// } from 'lucide-react';

// const WebinarThankYouPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const registrationData = location.state?.registrationData;
//   const isPresentFromApi = location.state?.is_present;


//   const firstInitial = registrationData?.full_name
//     ?.split(' ')[0]
//     ?.charAt(0)
//     ?.toUpperCase();

//   const lastInitial = registrationData?.full_name
//     ?.split(' ')[1]
//     ?.charAt(0)
//     ?.toUpperCase();

//   const userInitials = `${firstInitial || ''}${lastInitial || ''}`;


//   // const [steps, setSteps] = useState({
//   //   enrollment: true,
//   //   whatsapp: false,
//   //   resume: false
//   // });
//   const [steps, setSteps] = useState(() => {
//     const savedSteps = localStorage.getItem('webinar_steps');
//     if (savedSteps) {
//       return JSON.parse(savedSteps);
//     }

//     return {
//       enrollment: true,
//       whatsapp: false,
//       resume: isPresentFromApi === 1
//     };
//   });

//   const [selectedFile, setSelectedFile] = useState(null);
//   const [uploadingResume, setUploadingResume] = useState(false);

//   const whatsappLink = "https://chat.whatsapp.com/Lgp59myi6TiGU9LJvarLQR";

//   useEffect(() => {
//     if (!registrationData) {
//       navigate('/webinar-registration');
//     }
//   }, [registrationData, navigate]);

//   useEffect(() => {
//     localStorage.setItem('webinar_steps', JSON.stringify(steps));
//   }, [steps]);

//   useEffect(() => {
//     if (isPresentFromApi === 1) {
//       setSteps(prev => ({
//         ...prev,
//         resume: true
//       }));
//     }
//   }, [isPresentFromApi]);



//   const showToast = (message, type = 'success') => {
//     const toast = document.createElement('div');
//     toast.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'
//       } text-white font-medium`;
//     toast.textContent = message;
//     document.body.appendChild(toast);

//     setTimeout(() => {
//       toast.style.opacity = '0';
//       setTimeout(() => document.body.removeChild(toast), 300);
//     }, 3000);
//   };

//   const handleWhatsAppClick = () => {
//     setSteps(prev => ({ ...prev, whatsapp: true }));
//     window.open(whatsappLink, '_blank');
//     showToast('Redirecting to WhatsApp...', 'success');
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
//       if (!allowedTypes.includes(file.type)) {
//         showToast('Please upload PDF, DOC, or DOCX file only', 'error');
//         return;
//       }
//       if (file.size > 15 * 1024 * 1024) {
//         showToast('File size should not exceed 15 MB', 'error');
//         return;
//       }
//       setSelectedFile(file);
//     }
//   };

//   const handleResumeUpload = async () => {
//     if (!selectedFile || !registrationData?.registration_id) {
//       showToast('Missing resume or registration id', 'error');
//       return;
//     }

//     setUploadingResume(true);

//     try {
//       const formData = new FormData();
//       formData.append('resume', selectedFile);
//       formData.append('registration_id', registrationData.registration_id);

//       const response = await fetch(
//         'https://campus.internshipstudio.com/api/webinars/upload_resume.php',
//         {
//           method: 'POST',
//           body: formData,
//         }
//       );

//       const data = await response.json();

//       if (data.success) {
//         showToast('Resume uploaded successfully!', 'success');
//         setSteps(prev => ({ ...prev, resume: true }));
//         setSelectedFile(null);
//       } else {
//         showToast(data.message || 'Upload failed', 'error');
//       }
//     } catch (error) {
//       showToast('Network error. Please try again.', 'error');
//     } finally {
//       setUploadingResume(false);
//     }
//   };

//   const completedCount = Object.values(steps).filter(Boolean).length;
//   const progressPercentage = (completedCount / 3) * 100;

//   return (
//     <div className="min-h-screen bg-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
//       {/* Top Bar */}
//       <div className="sticky top-0 z-50 bg-slate-800 border-b border-slate-700 shadow-lg">
//         <div className="max-w-4xl mx-auto px-4 py-4">
//           <div className="flex justify-between items-center">
//             {/* <div className="text-emerald-500 font-extrabold text-xl">
//               InternshipStudio
//             </div> */}
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">
//                 {userInitials}
//               </div>
//             </div>

//             <div className="flex items-center gap-2 text-slate-400 text-sm">
//               <Calendar className="w-4 h-4" />
//               <strong className="text-slate-200">{registrationData?.webinar_date}</strong>
//               <span className="text-slate-500">•</span>
//               <Clock className="w-4 h-4" />
//               <strong className="text-slate-200">{registrationData?.webinar_time}</strong>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Container */}
//       <div className="max-w-4xl mx-auto px-4 py-8">
//         {/* Success Header */}
//         <div className="text-center mb-8 animate-fadeInDown">
//           <h1 className="text-3xl md:text-4xl font-extrabold text-slate-100 mb-2">
//             Enrolled Successfully!
//           </h1>
//           <p className="text-slate-400 text-lg mb-6">
//             Welcome, {registrationData?.full_name}
//           </p>

//           {/* Webinar Details Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
//             <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 shadow-lg">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
//                   <Calendar className="w-5 h-5 text-emerald-500" />
//                 </div>
//                 <div className="text-left">
//                   <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Date</div>
//                   <div className="text-sm font-bold text-slate-100">{registrationData?.webinar_date}</div>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 shadow-lg">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
//                   <Clock className="w-5 h-5 text-emerald-500" />
//                 </div>
//                 <div className="text-left">
//                   <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Time</div>
//                   <div className="text-sm font-bold text-slate-100">{registrationData?.webinar_time}</div>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 shadow-lg">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
//                   <Video className="w-5 h-5 text-emerald-500" />
//                 </div>
//                 <div className="text-left">
//                   <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Platform</div>
//                   <div className="text-sm font-bold text-slate-100">Online Webinar</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Progress Container */}
//         <div className="bg-slate-800 rounded-2xl p-6 mb-8 border border-slate-700 shadow-lg">
//           <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
//             Your Progress
//           </div>
//           <div className="flex items-center gap-3">
//             <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
//               <div
//                 className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000"
//                 style={{ width: `${progressPercentage}%` }}
//               ></div>
//             </div>
//             <div className="text-sm font-semibold text-emerald-500">
//               {completedCount} of 3
//             </div>
//           </div>
//         </div>

//         {/* Step 1: Completed */}
//         <div className="bg-slate-800/50 bg-gradient-to-r from-emerald-500/10 to-transparent rounded-2xl p-6 mb-6 border-2 border-slate-700 shadow-lg opacity-80 animate-fadeInUp">
//           <div className="flex items-start gap-4 mb-4">
//             <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-lg">
//               ✓
//             </div>
//             <div className="flex-1">
//               <div className="text-sm font-semibold text-emerald-500 uppercase tracking-wider mb-1">
//                 Step 1 • Completed
//               </div>
//               <div className="text-xl font-bold text-slate-100">
//                 Enrollment Confirmed
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Step 2: Active - WhatsApp */}
//         <div className={`bg-slate-800 rounded-2xl p-6 mb-6 border-2 shadow-xl transition-all duration-500 animate-fadeInUp ${steps.whatsapp ? 'border-emerald-500 shadow-emerald-500/25 opacity-80 bg-gradient-to-r from-emerald-500/10 to-transparent' : 'border-emerald-500 shadow-emerald-500/40'
//           }`} style={{ animationDelay: '0.1s' }}>
//           <div className="flex items-start gap-4 mb-5">
//             <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-extrabold text-xl transition-all ${steps.whatsapp ? 'bg-emerald-500' : 'bg-gradient-to-br from-emerald-500 to-emerald-400 shadow-lg shadow-emerald-500/40'
//               }`}>
//               {steps.whatsapp ? '✓' : '2'}
//             </div>
//             <div className="flex-1">
//               <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${steps.whatsapp ? 'text-emerald-500' : 'text-emerald-400'
//                 }`}>
//                 Step 2 {steps.whatsapp ? '• Completed' : '• Action Required'}
//               </div>
//               <div className="text-xl font-bold text-slate-100 mb-1">
//                 Join WhatsApp Community
//               </div>
//               <div className="text-sm text-slate-400">
//                 Get live updates, reminders & connect with 500+ members
//               </div>
//             </div>
//           </div>

//           {!steps.whatsapp && (
//             <div className="pl-16">
//               {/* Benefits */}

//               <div className='flex justify-between'>
//                 {/* QR and Button */}
//                 <div className="flex items-center gap-4 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl mb-5 w-1/2">
//                   <div className="bg-white p-2 rounded-lg">
//                     <img
//                       src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(whatsappLink)}`}
//                       alt="WhatsApp QR"
//                       className="w-24 h-24"
//                     />
//                   </div>
//                   <div className="flex-1">
//                     <h4 className="text-sm font-semibold text-slate-200 mb-1">Scan QR Code</h4>
//                     <p className="text-xs text-slate-400 mb-3">Or click the button below</p>
//                     <div className="inline-flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-full text-xs font-medium text-slate-400 border border-slate-700">
//                       <Users className="w-3 h-3" />
//                       500+ members
//                     </div>
//                   </div>
//                 </div>


//                 <div className="ml-2 grid gap-3 mb-5 w-1/2">
//                   {['Live webinar reminders', 'Exclusive content & updates', 'Direct Q&A with experts'].map((benefit, index) => (
//                     <div key={index} className="flex items-center gap-3 text-sm bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-3">
//                       <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
//                       <span className="text-slate-300">{benefit}</span>
//                     </div>
//                   ))}
//                 </div>


//               </div>

//               {/* Join Button */}
//               <button
//                 onClick={handleWhatsAppClick}
//                 className="w-full bg-gradient-to-r from-emerald-500 to-emerald-400 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-xl hover:shadow-emerald-500/50 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 border border-emerald-400 flex items-center justify-center gap-2"
//               >
//                 <MessageCircle className="w-5 h-5" />
//                 Join WhatsApp Group
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Step 3: Resume Upload */}
//         <div className={`bg-slate-800 rounded-2xl p-6 mb-8 border-2 shadow-xl transition-all duration-500 animate-fadeInUp ${steps.resume ? 'border-emerald-500 shadow-emerald-500/25 opacity-80 bg-gradient-to-r from-emerald-500/10 to-transparent' : 'border-slate-700'
//           }`} style={{ animationDelay: '0.2s' }}>
//           <div className="flex items-start gap-4 mb-5">
//             <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-extrabold text-xl transition-all ${steps.resume ? 'bg-emerald-500' : 'bg-slate-700 text-slate-400'
//               }`}>
//               {steps.resume ? '✓' : '3'}
//             </div>
//             <div className="flex-1">
//               <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${steps.resume ? 'text-emerald-500' : 'text-slate-500'
//                 }`}>
//                 Step 3 {steps.resume ? '• Completed' : '• Optional'}
//               </div>
//               <div className="text-xl font-bold text-slate-100 mb-1">
//                 Upload Your Resume
//               </div>
//               <div className="text-sm text-slate-400">
//                 Unlock exclusive job opportunities & career resources
//               </div>
//             </div>
//           </div>

//           {!steps.resume && (
//             <div className="pl-16">
//               {/* Upload Area */}
//               <label className="block cursor-pointer mb-5">
//                 <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${selectedFile
//                   ? 'border-emerald-500 bg-emerald-500/5'
//                   : 'border-slate-600 bg-emerald-500/5 hover:border-emerald-500 hover:bg-emerald-500/10'
//                   }`}>
//                   <input
//                     type="file"
//                     accept=".pdf,.doc,.docx"
//                     onChange={handleFileChange}
//                     className="hidden"
//                   />
//                   {selectedFile ? (
//                     <div className="space-y-3">
//                       <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto" />
//                       <div>
//                         <p className="text-emerald-400 font-semibold">{selectedFile.name}</p>
//                         <p className="text-slate-400 text-sm mt-1">
//                           {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
//                         </p>
//                       </div>
//                       <button
//                         onClick={(e) => {
//                           e.preventDefault();
//                           setSelectedFile(null);
//                         }}
//                         className="text-rose-400 hover:text-rose-300 text-sm flex items-center gap-1 mx-auto"
//                       >
//                         <X className="w-4 h-4" />
//                         Remove
//                       </button>
//                     </div>
//                   ) : (
//                     <div className="space-y-3">
//                       <div className="w-14 h-14 bg-slate-800 rounded-xl flex items-center justify-center mx-auto border border-slate-700">
//                         <Upload className="w-7 h-7 text-emerald-500" />
//                       </div>
//                       <div>
//                         <h4 className="text-base font-semibold text-slate-100 mb-1">
//                           Click to browse files
//                         </h4>
//                         <p className="text-sm text-slate-400">or drag and drop</p>
//                       </div>
//                       <div className="flex gap-2 justify-center mt-3">
//                         {['PDF', 'DOC', 'DOCX'].map(format => (
//                           <span key={format} className="px-3 py-1 bg-slate-800 rounded-full text-xs font-medium text-slate-400 border border-slate-700">
//                             {format}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </label>

//               {/* Upload Button */}
//               <button
//                 onClick={handleResumeUpload}
//                 disabled={!selectedFile || uploadingResume}
//                 className={`w-full py-3 px-6 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 border ${!selectedFile || uploadingResume
//                   ? 'bg-slate-700 border-slate-600 text-slate-400 cursor-not-allowed'
//                   : 'bg-slate-800 border-slate-700 hover:border-emerald-500 hover:text-emerald-400'
//                   }`}
//               >
//                 {uploadingResume ? (
//                   <>
//                     <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
//                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
//                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
//                     </svg>
//                     Uploading...
//                   </>
//                 ) : (
//                   <>
//                     <Upload className="w-5 h-5" />
//                     Upload Resume
//                   </>
//                 )}
//               </button>
//             </div>
//           )}
//         </div>

//         {/* What's Next Box */}
//         <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg">
//           <div className="flex items-center gap-2 text-xl font-bold text-slate-100 mb-6">
//             <HelpCircle className="w-6 h-6 text-emerald-500" />
//             What's Next?
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {[
//               { icon: Mail, text: 'Check your email for the webinar link' },
//               { icon: Calendar, text: 'Add the event to your calendar' },
//               { icon: HelpCircle, text: 'Prepare your questions for the Q&A session' },
//               { icon: Clock, text: 'Join 30 minutes early to test your setup' }
//             ].map((item, index) => (
//               <div key={index} className="flex items-center gap-4 p-4 bg-emerald-500/5 rounded-xl transition-all hover:bg-emerald-500/10 hover:translate-x-1 border border-transparent hover:border-emerald-500/30">
//                 <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center shadow-md border border-slate-700">
//                   <item.icon className="w-5 h-5 text-emerald-500" />
//                 </div>
//                 <div className="text-sm text-slate-400 leading-snug">
//                   {item.text}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="text-center py-8 text-slate-500 text-sm">
//           Questions? Contact us at{' '}
//           <a href="mailto:support@internshipstudio.com" className="text-emerald-500 font-medium hover:text-emerald-400">
//             support@internshipstudio.com
//           </a>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes fadeInDown {
//           from {
//             opacity: 0;
//             transform: translateY(-20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         .animate-fadeInDown {
//           animation: fadeInDown 0.6s ease;
//         }
//         .animate-fadeInUp {
//           animation: fadeInUp 0.6s ease backwards;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default WebinarThankYouPage;





















import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  CheckCircle,
  Clock,
  Upload,
  MessageCircle,
  Calendar,
  FileText,
  Users,
  Mail,
  Video,
  HelpCircle,
  X
} from 'lucide-react';

const WebinarThankYouPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const registrationData = location.state?.registrationData;
  const isPresentFromApi = location.state?.is_present;

  const firstInitial = registrationData?.full_name
    ?.split(' ')[0]
    ?.charAt(0)
    ?.toUpperCase();

  const lastInitial = registrationData?.full_name
    ?.split(' ')[1]
    ?.charAt(0)
    ?.toUpperCase();

  const userInitials = `${firstInitial || ''}${lastInitial || ''}`;

  const [steps, setSteps] = useState(() => {
    const savedSteps = localStorage.getItem('webinar_steps');
    if (savedSteps) {
      return JSON.parse(savedSteps);
    }

    return {
      enrollment: true,
      whatsapp: false,
      resume: isPresentFromApi === 1
    };
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const whatsappLink = "https://chat.whatsapp.com/Lgp59myi6TiGU9LJvarLQR";

  useEffect(() => {
    if (!registrationData) {
      navigate('/webinar-registration');
    }
  }, [registrationData, navigate]);

  useEffect(() => {
    localStorage.setItem('webinar_steps', JSON.stringify(steps));
  }, [steps]);

  useEffect(() => {
    if (isPresentFromApi === 1) {
      setSteps(prev => ({
        ...prev,
        resume: true
      }));
    }
  }, [isPresentFromApi]);

  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'
      } text-white font-medium`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
  };

  const handleWhatsAppClick = () => {
    setSteps(prev => ({ ...prev, whatsapp: true }));
    window.open(whatsappLink, '_blank');
    showToast('Redirecting to WhatsApp...', 'success');
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        showToast('Please upload PDF, DOC, or DOCX file only', 'error');
        return;
      }
      if (file.size > 15 * 1024 * 1024) {
        showToast('File size should not exceed 15 MB', 'error');
        return;
      }
      setSelectedFile(file);

      // Auto-upload after file selection
      await handleResumeUpload(file);
    }
  };

  const handleResumeUpload = async (file = selectedFile) => {
    if (!file || !registrationData?.registration_id) {
      showToast('Missing resume or registration id', 'error');
      return;
    }

    setUploadingResume(true);

    try {
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('registration_id', registrationData.registration_id);

      const response = await fetch(
        'https://campus.internshipstudio.com/api/webinars/upload_resume.php',
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        showToast('Resume uploaded successfully!', 'success');
        setSteps(prev => ({ ...prev, resume: true }));
        setSelectedFile(null);
        setShowUploadModal(false);
      } else {
        showToast(data.message || 'Upload failed', 'error');
      }
    } catch (error) {
      showToast('Network error. Please try again.', 'error');
    } finally {
      setUploadingResume(false);
    }
  };

  const completedCount = Object.values(steps).filter(Boolean).length;
  const progressPercentage = (completedCount / 3) * 100;

  return (
    <div className="min-h-screen bg-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-slate-800 border-b border-slate-700 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              {/* <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                {userInitials}
              </div> */}
              <img className='w-fit h-6 sm:w-fit sm:h-10' src='/logoth.png' />
            </div>

            <div className="flex items-center gap-2 text-slate-400 text-xs sm:text-sm">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
              <strong className="text-slate-200 hidden sm:inline">{registrationData?.webinar_date}</strong>
              <strong className="text-slate-200 sm:hidden text-xs">{registrationData?.webinar_date?.split(',')[0]}</strong>
              <span className="text-slate-500 hidden sm:inline">•</span>
              <Clock className="w-3 h-3 sm:w-4 sm:h-4 hidden sm:inline" />
              <strong className="text-slate-200 hidden sm:inline">{registrationData?.webinar_time}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Container */}
      <div className="max-w-4xl mx-auto px-4 py-3">
        {/* Success Header */}
        <div className="text-center mb-6 animate-fadeInDown">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-100 mb-2">
            Enrolled Successfully!
          </h1>
          {/* <p className="text-slate-400 text-base sm:text-lg mb-6">
            Welcome, {registrationData?.full_name}
          </p> */}

          {/* Webinar Details Cards */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-emerald-500" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Date</div>
                  <div className="text-sm font-bold text-slate-100">{registrationData?.webinar_date}</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-emerald-500" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Time</div>
                  <div className="text-sm font-bold text-slate-100">{registrationData?.webinar_time}</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <Video className="w-5 h-5 text-emerald-500" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Platform</div>
                  <div className="text-sm font-bold text-slate-100">Online Webinar</div>
                </div>
              </div>
            </div>
          </div> */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6">
            <div className="bg-slate-800 rounded-lg sm:rounded-2xl p-2 sm:p-4 border border-slate-700 shadow-lg">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-3">
                <div className="w-6 h-6 sm:w-10 sm:h-10 bg-emerald-500/20 rounded-md sm:rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-3 h-3 sm:w-5 sm:h-5 text-emerald-500" />
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-[8px] sm:text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Date</div>
                  <div className="text-[10px] sm:text-sm font-bold text-slate-100 leading-tight">{registrationData?.webinar_date}</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg sm:rounded-2xl p-2 sm:p-4 border border-slate-700 shadow-lg">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-3">
                <div className="w-6 h-6 sm:w-10 sm:h-10 bg-emerald-500/20 rounded-md sm:rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-3 h-3 sm:w-5 sm:h-5 text-emerald-500" />
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-[8px] sm:text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Time</div>
                  <div className="text-[10px] sm:text-sm font-bold text-slate-100 leading-tight">{registrationData?.webinar_time}</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg sm:rounded-2xl p-2 sm:p-4 border border-slate-700 shadow-lg">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-3">
                <div className="w-6 h-6 sm:w-10 sm:h-10 bg-emerald-500/20 rounded-md sm:rounded-lg flex items-center justify-center flex-shrink-0">
                  <Video className="w-3 h-3 sm:w-5 sm:h-5 text-emerald-500" />
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-[8px] sm:text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Platform</div>
                  <div className="text-[10px] sm:text-sm font-bold text-slate-100 leading-tight">Online Webinar</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Container */}
        <div className="bg-slate-800 rounded-2xl px-6 py-2 mb-4 border border-slate-700 shadow-lg">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
            Your Progress
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="text-sm font-semibold text-emerald-500">
              {completedCount} of 3
            </div>
          </div>
        </div>

        {/* Step 1: Completed */}
        <div className="bg-slate-800/50 bg-gradient-to-r from-emerald-500/10 to-transparent rounded-2xl px-4 py-2 sm:px-6 sm:py-2 mb-4 border-2 border-slate-700 shadow-lg opacity-80 animate-fadeInUp">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-extrabold text-lg sm:text-xl shadow-lg">
              ✓
            </div>
            <div className="flex-1">
              <div className="text-xs sm:text-sm font-semibold text-emerald-500 uppercase tracking-wider">
                Step 1 • Completed
              </div>
              <div className="text-lg sm:text-xl font-bold text-slate-100">
                Enrollment Confirmed
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Active - WhatsApp */}
        <div className={`bg-slate-800 rounded-2xl p-4 sm:p-6 mb-4 border-2 shadow-xl transition-all duration-500 animate-fadeInUp ${steps.whatsapp ? 'border-emerald-500 shadow-emerald-500/25 opacity-80 bg-gradient-to-r from-emerald-500/10 to-transparent' : 'border-emerald-500 shadow-emerald-500/40'
          }`} style={{ animationDelay: '0.1s' }}>
          <div className="flex items-start gap-3 sm:gap-4 mb-5">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-white font-extrabold text-lg sm:text-xl transition-all ${steps.whatsapp ? 'bg-emerald-500' : 'bg-gradient-to-br from-emerald-500 to-emerald-400 shadow-lg shadow-emerald-500/40'
              }`}>
              {steps.whatsapp ? '✓' : '2'}
            </div>
            <div className="flex-1">
              <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${steps.whatsapp ? 'text-emerald-500' : 'text-emerald-400'
                }`}>
                Step 2 {steps.whatsapp ? '• Completed' : '• Action Required'}
              </div>
              <div className="text-lg sm:text-xl font-bold text-slate-100">
                Join WhatsApp Community
              </div>

            </div>
          </div>

          {!steps.whatsapp && (
            <div className="sm:pl-16">
              {/* Benefits and QR Code - Responsive Layout */}
              {/* <div className='flex flex-col md:flex-row justify-between gap-4'>
                
                <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl mb-3 sm:mb-5 w-full md:w-1/2">
                  <div className="bg-white p-1.5 sm:p-2 rounded-lg flex-shrink-0">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(whatsappLink)}`}
                      alt="WhatsApp QR"
                      className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-semibold text-slate-200 mb-1">Scan QR Code</h4>
                    <p className="text-[10px] sm:text-xs text-slate-400 mb-2 sm:mb-3">Or click the button below</p>
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-slate-800 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium text-slate-400 border border-slate-700">
                      <Users className="w-3 h-3" />
                      500+ members
                    </div>
                  </div>
                </div>

                
                <div className="grid gap-2 sm:gap-3 mb-3 sm:mb-5 w-full md:w-1/2">
                  {['Live webinar reminders', 'Exclusive content & updates', 'Direct Q&A with experts'].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-2 sm:p-3">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500 flex-shrink-0" />
                      <span className="text-slate-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div> */}

              <div className='flex flex-col md:flex-row justify-between gap-4'>
                {/* QR and Benefits Row (Mobile) / QR Section (Desktop) */}
                <div className="flex gap-3 sm:gap-4 mb-3 sm:mb-5 w-full md:w-1/2">
                  {/* QR Code Container */}
                  <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl flex-shrink-0 md:flex-1">
                    <div className="bg-white p-1.5 sm:p-2 rounded-lg flex-shrink-0">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(whatsappLink)}`}
                        alt="WhatsApp QR"
                        className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
                      />
                    </div>
                    <div className="flex-1 min-w-0 hidden md:block">
                      <h4 className="text-xs sm:text-sm font-semibold text-slate-200 mb-1">Scan QR Code</h4>
                      <p className="text-[10px] sm:text-xs text-slate-400 mb-2 sm:mb-3">Or click the button below</p>
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-slate-800 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium text-slate-400 border border-slate-700">
                        <Users className="w-3 h-3" />
                        500+ members
                      </div>
                    </div>
                  </div>

                  {/* Benefits (Mobile - One Row) */}
                  <div className="flex md:hidden flex-col gap-2 justify-center flex-1">
                    {['Live webinar reminders', 'Exclusive content & updates', 'Direct Q&A with experts'].map((benefit, index) => (
                      <div key={index} className="flex items-center gap-2 text-[10px] bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-2">
                        <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                        <span className="text-slate-300 leading-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits (Desktop - Separate Column) */}
                <div className="hidden md:grid gap-2 sm:gap-3 mb-3 sm:mb-5 w-full md:w-1/2">
                  {['Live webinar reminders', 'Exclusive content & updates', 'Direct Q&A with experts'].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-2 sm:p-3">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500 flex-shrink-0" />
                      <span className="text-slate-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Join Button */}
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-400 text-white font-semibold py-3 px-4 sm:px-6 rounded-xl hover:shadow-xl hover:shadow-emerald-500/50 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 border border-emerald-400 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                Join WhatsApp Group
              </button>
              <div className="text-[11px] mt-3 text-slate-400">
                Get live updates, reminders & connect with 500+ members
              </div>
            </div>
          )}
        </div>

        {/* Step 3: Resume Upload */}
        <div className={`bg-slate-800 rounded-2xl p-4 sm:p-6 mb-8 border-2 shadow-xl transition-all duration-500 animate-fadeInUp ${steps.resume ? 'border-emerald-500 shadow-emerald-500/25 opacity-80 bg-gradient-to-r from-emerald-500/10 to-transparent' : 'border-slate-700'
          }`} style={{ animationDelay: '0.2s' }}>
          <div className="flex items-start gap-3 sm:gap-4 mb-5">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-white font-extrabold text-lg sm:text-xl transition-all ${steps.resume ? 'bg-emerald-500' : 'bg-slate-700 text-slate-400'
              }`}>
              {steps.resume ? '✓' : '3'}
            </div>
            <div className="flex-1">
              <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${steps.resume ? 'text-emerald-500' : 'text-slate-500'
                }`}>
                Step 3 {steps.resume ? '• Completed' : '• Optional'}
              </div>
              <div className="text-lg sm:text-xl font-bold text-slate-100 mb-1">
                Upload Your Resume
              </div>
              <div className="text-sm text-slate-400">
                Unlock exclusive job opportunities & career resources
              </div>
            </div>
          </div>

          {!steps.resume && (
            <div className="sm:pl-16">
              {/* Upload Button */}
              <button
                onClick={() => setShowUploadModal(true)}
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-400 text-white font-semibold py-3 px-4 sm:px-6 rounded-xl hover:shadow-xl hover:shadow-emerald-500/50 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 border border-emerald-400 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <Upload className="w-4 h-4 sm:w-5 sm:h-5" />
                Upload Resume
              </button>
            </div>
          )}

          {steps.resume && (
            <div className="sm:pl-16">
              {/* Uploaded Button */}
              <button
                disabled
                className="w-full bg-slate-700 border-slate-600 text-slate-400 cursor-not-allowed py-3 px-4 sm:px-6 rounded-xl font-semibold flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                Uploaded
              </button>
            </div>
          )}
        </div>

        {/* What's Next Box */}
        <div className="bg-slate-800 rounded-2xl p-4 sm:p-6 border border-slate-700 shadow-lg">
          <div className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-100 mb-4 sm:mb-6">
            <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500" />
            What's Next?
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {[
              { icon: Mail, text: 'Check your email for the webinar link' },
              { icon: Calendar, text: 'Add the event to your calendar' },
              { icon: HelpCircle, text: 'Prepare your questions for the Q&A session' },
              { icon: Clock, text: 'Join 30 minutes early to test your setup' }
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-emerald-500/5 rounded-xl transition-all hover:bg-emerald-500/10 hover:translate-x-1 border border-transparent hover:border-emerald-500/30">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-800 rounded-lg flex items-center justify-center shadow-md border border-slate-700 flex-shrink-0">
                  <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
                </div>
                <div className="text-xs sm:text-sm text-slate-400 leading-snug">
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-6 sm:py-8 text-slate-500 text-xs sm:text-sm">
          Questions? Contact us at{' '}
          <a href="mailto:support@internshipstudio.com" className="text-emerald-500 font-medium hover:text-emerald-400">
            support@internshipstudio.com
          </a>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-800 rounded-2xl max-w-md w-full p-6 border border-slate-700 shadow-2xl animate-scaleIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-100">Upload Resume</h3>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setSelectedFile(null);
                }}
                className="text-slate-400 hover:text-slate-200 transition-colors"
                disabled={uploadingResume}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Upload Area */}
            <label className="block cursor-pointer">
              <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${uploadingResume ? 'pointer-events-none opacity-50' : ''
                } ${selectedFile
                  ? 'border-emerald-500 bg-emerald-500/5'
                  : 'border-slate-600 bg-emerald-500/5 hover:border-emerald-500 hover:bg-emerald-500/10'
                }`}>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                  disabled={uploadingResume}
                />
                {uploadingResume ? (
                  <div className="space-y-3">
                    <svg className="animate-spin h-14 w-14 text-emerald-500 mx-auto" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <p className="text-emerald-400 font-semibold">Uploading...</p>
                    <p className="text-slate-400 text-sm">Please wait</p>
                  </div>
                ) : selectedFile ? (
                  <div className="space-y-3">
                    <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto" />
                    <div>
                      <p className="text-emerald-400 font-semibold">{selectedFile.name}</p>
                      <p className="text-slate-400 text-sm mt-1">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center mx-auto border border-slate-600">
                      <Upload className="w-7 h-7 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-slate-100 mb-1">
                        Click to browse files
                      </h4>
                      <p className="text-sm text-slate-400">or drag and drop</p>
                    </div>
                    <div className="flex gap-2 justify-center mt-3">
                      {['PDF', 'DOC', 'DOCX'].map(format => (
                        <span key={format} className="px-3 py-1 bg-slate-700 rounded-full text-xs font-medium text-slate-400 border border-slate-600">
                          {format}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 mt-2">Max file size: 15 MB</p>
                  </div>
                )}
              </div>
            </label>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeInDown {
          animation: fadeInDown 0.6s ease;
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease backwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default WebinarThankYouPage;