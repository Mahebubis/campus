import React, { useState, useRef, useEffect } from "react";
import {
    Briefcase,
    GraduationCap,
    Award,
    Globe,
    Languages as LanguagesIcon,
    Users,
    FileText,
    Code,
    ExternalLink,
    Bookmark,
    Calendar,  // keep only this one
    User,
    MapPin,
    ChevronDown,
    ChevronUp,
    ChevronRight,
    ArrowLeft,
    Brain,
    Eye,
    Edit,
    MessageSquare,  // keep this
} from "lucide-react";

import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios";


const ViewFullProfile = () => {
    // Get URL query parameters
    const [searchParams] = useSearchParams();
    const job_id = searchParams.get("job_id");
    const applicant_name = searchParams.get("applicant_name");
    const applicant_status = searchParams.get("applicant_status");
    const applicant_id = searchParams.get("applicant_id");
    const user_id = searchParams.get("user_id");
    console.log('user_id: ', user_id);
    // State for API data, error and loading indicator
    const [applicationData, setApplicationData] = useState(null);
    const [error, setError] = useState(null);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [loading, setLoading] = useState(true);
    const [nextStepsOpen, setNextStepsOpen] = useState(false);
    const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
    const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);
    const [isNotesModalOpen, setIsNotesModalOpen] = useState(false);
    const [showAllQuestions, setShowAllQuestions] = useState(false);
    const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
    const [currentStatus, setCurrentStatus] = useState(applicant_status);
    const [allApplicants, setAllApplicants] = useState([]);
    const [currentApplicantIndex, setCurrentApplicantIndex] = useState(null);
    const [slideDirection, setSlideDirection] = useState(null);
    const [filteredApplicants, setFilteredApplicants] = useState([]);
    const [initialStatus] = useState(() => searchParams.get("applicant_status"));




    // New state for mobile actions menu
    const [mobileActionsOpen, setMobileActionsOpen] = useState(false);

    const nextStepsRef = useRef(null);
    const mobileActionsRef = useRef(null);
    const navigate = useNavigate();








    // Fetch API data on mount
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);

            const jobId = searchParams.get("job_id");
            const applicantId = searchParams.get("applicant_id");
            // const userId = searchParams.get("userr_id");
            const userId = searchParams.get("userr_id") || searchParams.get("user_id");

            let url;
            if (userId && userId !== "null") {
                url = `https://hire.internshipstudio.com/api/full_profile.php?user_id=${userId}`;
            } else if (jobId && applicantId) {
                url = `https://hire.internshipstudio.com/api/application_detail.php?job_id=${jobId}&applicant_id=${applicantId}`;
            } else {
                setError("Missing job_id & applicant_id or user_id in URL.");
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(url, { credentials: "include" });
                const data = await response.json();

                if (data.status === "success") {
                    setApplicationData(data.data);
                    setCurrentStatus(searchParams.get("applicant_status"));
                } else {
                    setError(data.message || "Failed to fetch application details.");
                }
            } catch (err) {
                console.error("Error fetching application details:", err);
                setError("An error occurred while fetching application details.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [searchParams]);   // ✅ only depend on searchParams




    // Fetch all applicants for the job
    // useEffect(() => {
    //   const fetchApplicants = async () => {
    //     if (!job_id) return;
    //     try {
    //       const response = await fetch(
    //         `https://hire.internshipstudio.com/api/fetch_applications.php?job_id=${job_id}`,
    //         { credentials: "include" }
    //       );
    //       const data = await response.json();
    //       if (data.status === "success" && Array.isArray(data.data)) {
    //         setAllApplicants(data.data);

    //         // find current index
    //         const index = data.data.findIndex(a => String(a.applicant_id) === String(applicant_id));
    //         setCurrentApplicantIndex(index !== -1 ? index : 0);
    //       }
    //     } catch (err) {
    //       console.error("Error fetching applicants list:", err);
    //     }
    //   };
    //   fetchApplicants();
    // }, [job_id, applicant_id]);

    useEffect(() => {
        const fetchApplicants = async () => {
            if (!job_id) return;
            try {
                const response = await fetch(
                    `https://hire.internshipstudio.com/api/fetch_applications.php?job_id=${job_id}`,
                    { credentials: "include" }
                );
                const data = await response.json();

                if (data.status === "success" && Array.isArray(data.data)) {
                    setAllApplicants(data.data);

                    // Filter by applicant_status
                    // const status = searchParams.get("applicant_status");
                    const status = initialStatus;

                    // const filtered = data.data.filter(
                    //   (a) => String(a.status) === String(status)
                    // );
                    // setFilteredApplicants(filtered);

                    const filtered = data.data.filter(a => String(a.status) === String(initialStatus));
                    setFilteredApplicants(filtered);



                    // Identify current index within filtered list
                    const index = filtered.findIndex(
                        (a) => String(a.applicant_id) === String(applicant_id)
                    );
                    // setCurrentApplicantIndex(index !== -1 ? index : 0);
                    // Don't override if we're navigating
                    if (currentApplicantIndex === null) {
                        setCurrentApplicantIndex(index !== -1 ? index : 0);
                    }

                }
            } catch (err) {
                console.error("Error fetching applicants list:", err);
            }
        };
        fetchApplicants();
        // }, [job_id, applicant_id, searchParams]);
    }, [job_id, applicant_id, searchParams, currentApplicantIndex]);



    // Even if loading/error, all hooks must be called
    // We'll conditionally render inside our main return

    // Destructure API data (if available)
    const {
        candidate = {},
        education = [],
        jobs = [],
        extraCurricularActivities = [],
        certifications = [],
        projects = [],
        contact,
        online_profiles: onlineProfiles = [],
        career_profile: careerProfile = {},
        personal_details: personalDetails = {},
        screeningQuestions = [],
        job_title: jobTitle = "",
    } = applicationData || {};
    // For candidate skills and languages assume the API returns arrays
    const skills = candidate.skills || [];
    const languages = candidate.languages || [];

    // Online profiles can be derived or set to empty if not available

    // Personal details – adjust based on your API structure

    // Create section refs for navigation and scroll tracking
    const sectionRefs = {
        summary: useRef(null),
        education: useRef(null),
        experience: useRef(null),
        projects: useRef(null),
        onlineProfiles: useRef(null),
        skills: useRef(null),
        certifications: useRef(null),
        extracurricular: useRef(null),
        languages: useRef(null),
        activities: useRef(null),
        personalDetails: useRef(null),
    };

    const [activeSection, setActiveSection] = useState("summary");
    const [showAllSkills, setShowAllSkills] = useState(false);
    const [showAllCertifications, setShowAllCertifications] = useState(false);
    const [showAllProjects, setShowAllProjects] = useState(false);
    const [showAllExtracurricular, setShowAllExtracurricular] = useState(false);
    const [showFullAddress, setShowFullAddress] = useState(false);


    // Intersection Observer to update the active section as user scrolls
    useEffect(() => {
        const observerCallback = (entries) => {
            const visibleEntries = entries.filter((entry) => entry.isIntersecting);
            if (visibleEntries.length > 0) {
                visibleEntries.sort(
                    (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
                );
                const activeId = visibleEntries[0].target.getAttribute("id");
                if (activeId && activeId !== activeSection) {
                    setActiveSection(activeId);
                }
            }
        };

        const observerOptions = { threshold: 0.9 };
        const observer = new IntersectionObserver(
            observerCallback,
            observerOptions
        );

        Object.values(sectionRefs).forEach((ref) => {
            if (ref.current) {
                observer.observe(ref.current);
            }
        });

        return () => observer.disconnect();
    }, [activeSection, sectionRefs]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                nextStepsRef.current &&
                !nextStepsRef.current.contains(event.target)
            ) {
                setNextStepsOpen(false);
            }

            if (
                mobileActionsRef.current &&
                !mobileActionsRef.current.contains(event.target)
            ) {
                setMobileActionsOpen(false);
            }

            if (
                statusDropdownOpen &&
                !event.target.closest(".status-dropdown")
            ) {
                setStatusDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [statusDropdownOpen]);



    const scrollToSection = (sectionId) => {
        setActiveSection(sectionId);
        sectionRefs[sectionId].current?.scrollIntoView({ behavior: "smooth" });
    };

    const getProjectColor = (index) => {
        const colors = ["from-amber-500 to-orange-500"];
        return colors[index % colors.length];
    };

    const handleViewResume = () => {
        if (candidate.resume) {
            window.open(candidate.resume, "_blank");
        } else {
            toast.warn("Candidate has not uploaded resume");
        }
    };


    // const handleNavigateApplicant = (direction) => {
    //   if (!allApplicants.length) return;

    //   let newIndex = currentApplicantIndex;
    //   if (direction === "prev" && currentApplicantIndex > 0) {
    //     newIndex = currentApplicantIndex - 1;
    //   } else if (direction === "next" && currentApplicantIndex < allApplicants.length - 1) {
    //     newIndex = currentApplicantIndex + 1;
    //   }

    //   const nextApplicant = allApplicants[newIndex];
    //   if (nextApplicant) {
    //     setCurrentApplicantIndex(newIndex);   // ✅ update index here
    //     navigate(
    //       `/application-detail?job_id=${job_id}&applicant_id=${nextApplicant.applicant_id}&applicant_name=${encodeURIComponent(
    //         nextApplicant.name
    //       )}&applicant_status=${nextApplicant.status}&user_id=${nextApplicant.user_id}`
    //     );
    //   }
    // };






    const handleNavigateApplicant = (direction) => {
        if (!filteredApplicants.length) return;

        let newIndex = currentApplicantIndex;
        if (direction === "prev" && currentApplicantIndex > 0) {
            newIndex = currentApplicantIndex - 1;
        } else if (direction === "next" && currentApplicantIndex < filteredApplicants.length - 1) {
            newIndex = currentApplicantIndex + 1;
        }

        const nextApplicant = filteredApplicants[newIndex];
        console.log('nextApplicant: ', nextApplicant)
        if (nextApplicant) {
            setSlideDirection(direction);

            setTimeout(() => {
                setCurrentApplicantIndex(newIndex);
                navigate(
                    `/application-detail?job_id=${job_id}` +
                    `&applicant_id=${nextApplicant.id}` +
                    `&applicant_name=${encodeURIComponent(
                        nextApplicant.name || nextApplicant?.profile?.name || ""
                    )}` +
                    `&applicant_status=${nextApplicant.status}` +
                    `&userr_id=${nextApplicant.user_id || "null"}`
                );
                setSlideDirection(null);
            }, 300);
        }
    };







    const handleCreateChat = async () => {
        setLoadingMessages(true);
        try {
            const { data } = await axios.post(
                "https://hire.internshipstudio.com/api/create_chat.php",
                { user_id: user_id, job_id: "1836463851927112675" },
                { withCredentials: true }
            );
            if (data.status === "success" && data.application_id) {
                navigate(`/chat?application_id=${data.application_id}`);
            } else {
                toast.error(data.message || "Could not start chat");
            }
        } catch (err) {
            console.error(err);
            toast.error("An unexpected error occurred");
        } finally {
            setLoadingMessages(false);
        }
    };


    const handleCLickMessage = () => {
        if (user_id) {
            handleCreateChat();
        } else {
            navigate(`/chat?application_id=${applicant_id}`)
        }
    }

    const handleNextStepsAction = (action) => {
        if (action.id === "send-assignment") {
            setIsAssignmentModalOpen(true);
        } else if (action.id === "schedule-interview") {
            setIsInterviewModalOpen(true);
        } else if (action.id === "open-chat") {
            navigate(`/chat?application_id=${applicant_id}`);
        }
        setNextStepsOpen(false);
        setMobileActionsOpen(false);
    };



    // const handleChangeStatus = async (newStatus) => {
    //   const previousStatus = currentStatus; // use local state instead of applicant_status
    //   setCurrentStatus(newStatus); // update UI immediately
    //   setStatusDropdownOpen(false);
    //   setNextStepsOpen(false);
    //   setMobileActionsOpen(false);

    //   // Update URL in real time
    //   const params = new URLSearchParams(window.location.search);
    //   // params.set("applicant_status", newStatus);
    //   // navigate(`${window.location.pathname}?${params.toString()}`, { replace: true });
    //   const currentParams = new URLSearchParams(window.location.search);
    //   currentParams.set("status_updated", newStatus); // optional visual indicator
    //   navigate(`${window.location.pathname}?${currentParams.toString()}`, { replace: true });


    //   try {
    //     const response = await fetch(
    //       "https://hire.internshipstudio.com/api/change_status.php",
    //       {
    //         method: "POST",
    //         credentials: "include",
    //         headers: { "Content-Type": "application/json" },
    //         body: JSON.stringify({
    //           application_id: applicant_id,
    //           status: newStatus,
    //         }),
    //       }
    //     );
    //     const data = await response.json();

    //     if (data.status === "success") {
    //       toast(
    //         (t) => (
    //           <div className="flex items-center">
    //             <span>Status updated to {newStatus}.</span>
    //             <button
    //               className="ml-4 text-blue-500 underline"
    //               onClick={async () => {
    //                 try {
    //                   const revertResponse = await fetch(
    //                     "https://hire.internshipstudio.com/api/change_status.php",
    //                     {
    //                       method: "POST",
    //                       credentials: "include",
    //                       headers: { "Content-Type": "application/json" },
    //                       body: JSON.stringify({
    //                         application_id: applicant_id,
    //                         status: previousStatus,
    //                       }),
    //                     }
    //                   );
    //                   const revertData = await revertResponse.json();
    //                   if (revertData.status === "success") {
    //                     setCurrentStatus(previousStatus);
    //                     const revertParams = new URLSearchParams(window.location.search);
    //                     revertParams.set("applicant_status", previousStatus);
    //                     navigate(`${window.location.pathname}?${revertParams.toString()}`, { replace: true });
    //                   } else {
    //                     toast.error("Failed to undo status change.");
    //                   }
    //                 } catch {
    //                   toast.error("An error occurred while undoing status.");
    //                 }
    //                 toast.dismiss(t.id);
    //               }}
    //             >
    //               Undo
    //             </button>
    //           </div>
    //         ),
    //         { duration: 3000, position: "bottom-right" }
    //       );
    //     } else {
    //       toast.error("Failed to update status. Please try again.");
    //       setCurrentStatus(previousStatus); // rollback UI
    //     }
    //   } catch {
    //     toast.error("An error occurred while updating status.");
    //     setCurrentStatus(previousStatus); // rollback UI
    //   }
    // };


    const handleChangeStatus = async (newStatus) => {
        const previousStatus = currentStatus;
        setCurrentStatus(newStatus);
        setStatusDropdownOpen(false);
        setNextStepsOpen(false);
        setMobileActionsOpen(false);

        // ✅ Update URL so the query param reflects new status
        const params = new URLSearchParams(window.location.search);
        params.set("applicant_status", newStatus); // update in URL
        navigate(`${window.location.pathname}?${params.toString()}`, { replace: true });

        try {
            const response = await fetch(
                "https://hire.internshipstudio.com/api/change_status.php",
                {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        application_id: applicant_id,
                        status: newStatus,
                    }),
                }
            );
            const data = await response.json();

            if (data.status === "success") {
                toast((t) => (
                    <div className="flex items-center">
                        <span>Status updated to {newStatus}.</span>
                        <button
                            className="ml-4 text-blue-500 underline"
                            onClick={async () => {
                                try {
                                    const revertResponse = await fetch(
                                        "https://hire.internshipstudio.com/api/change_status.php",
                                        {
                                            method: "POST",
                                            credentials: "include",
                                            headers: { "Content-Type": "application/json" },
                                            body: JSON.stringify({
                                                application_id: applicant_id,
                                                status: previousStatus,
                                            }),
                                        }
                                    );
                                    const revertData = await revertResponse.json();
                                    if (revertData.status === "success") {
                                        setCurrentStatus(previousStatus);

                                        const revertParams = new URLSearchParams(window.location.search);
                                        revertParams.set("applicant_status", previousStatus);
                                        navigate(`${window.location.pathname}?${revertParams.toString()}`, { replace: true });
                                    } else {
                                        toast.error("Failed to undo status change.");
                                    }
                                } catch {
                                    toast.error("An error occurred while undoing status.");
                                }
                                toast.dismiss(t.id);
                            }}
                        >
                            Undo
                        </button>
                    </div>
                ), { duration: 3000, position: "bottom-right" });
            } else {
                toast.error("Failed to update status.");
                setCurrentStatus(previousStatus);
            }
        } catch {
            toast.error("An error occurred while updating status.");
            setCurrentStatus(previousStatus);
        }
    };

    const nextStepsOptions = [
        {
            id: "send-assignment",
            label: "Send assignment",
            icon: <Edit size={18} className="mr-2 text-gray-600" />,
        },
        {
            id: "schedule-interview",
            label: "Schedule interview",
            icon: <Calendar size={18} className="mr-2 text-gray-600" />,
        },
        {
            id: "open-chat",
            label: "Open chat",
            icon: <MessageSquare size={18} className="mr-2 text-gray-600" />,
        },
    ];


    if (loading)
        return (
            <div className="flex items-center justify-center h-screen bg-gray-50">
                <div className="flex flex-col items-center">
                    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-orange-500"></div>
                    <p className="text-gray-600 font-medium mt-4">
                        Loading application data...
                    </p>
                </div>
            </div>
        );

    if (error)
        return (
            <div className="p-8 flex flex-col items-center justify-center h-screen bg-gray-50">
                <div className="bg-white p-6 rounded-lg shadow-sm max-w-lg">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Error</h3>
                    <p className="text-gray-600">{error}</p>
                    <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md font-medium transition-all">
                        Try Again
                    </button>
                </div>
            </div>
        );

    if (!applicationData)
        return (
            <div className="p-8 flex items-center justify-center h-screen bg-gray-50">
                <div className="bg-white p-6 rounded-lg shadow-sm max-w-lg text-center">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                        No Application Data
                    </h3>
                    <p className="text-gray-600">
                        We couldn't find any application data. Please try again or contact
                        support.
                    </p>
                </div>
            </div>
        );

    const formatDate = (date) => {
        const options = { day: "2-digit", month: "2-digit", year: "numeric" };
        const formattedDate = new Date(date).toLocaleDateString("en-GB", options); // 'en-GB' gives dd/MM/yyyy format
        return formattedDate;
    };

    const SocialIcons = {
        LinkedIn: () => (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
            </svg>
        ),
        GitHub: () => (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
        ),
        X: () => (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
            </svg>
        ),
        Instagram: () => (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
        ),
        Medium: () => (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <path d="M8 9h1l3 3 3-3h1"></path>
                <path d="M8 15h8"></path>
            </svg>
        ),
        Behance: () => (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M9 9V3h4c1.1 0 2 .9 2 2s-.9 2-2 2H9Z"></path>
                <path d="M9 15v-6h4c1.1 0 2 .9 2 2s-.9 2-2 2H9Z"></path>
                <path d="M15 12h6"></path>
                <path d="M16 9h3"></path>
                <path d="M16 15h3"></path>
            </svg>
        ),
        ExternalLink: () => (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
        ),
    };

    const handleBack = () => {
        navigate(`/applications?job_id=${job_id}`);
    };



    const renderActionButtons = (status) => {
        console.log("renderActionButtons: ", status);

        if (status === "hired") {
            return null;
        } else if (status === "received" || status === "shortlisted") {
            return (
                <div className="ml-auto flex space-x-2">
                    {/* Reject button */}
                    <button
                        onClick={() => handleChangeStatus("rejected")}
                        className="px-4 py-2 rounded-md border border-red-200 bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 transition-colors duration-150"
                    >
                        Reject
                    </button>

                    {/* Shortlist button */}
                    <button
                        onClick={() => handleChangeStatus("shortlisted")}
                        disabled={currentStatus === "shortlisted"}
                        className={`px-4 py-2 rounded-md border border-orange-200 text-sm font-medium transition-colors duration-150 ${currentStatus === "shortlisted"
                            ? "bg-orange-200 text-orange-600 cursor-not-allowed"
                            : "bg-orange-50 text-[#fb923c] hover:bg-orange-100"
                            }`}
                    >
                        {currentStatus === "shortlisted" ? "Shortlisted" : "Shortlist"}
                    </button>

                    {/* Hire button */}
                    <button
                        onClick={() => handleChangeStatus("hired")}
                        disabled={currentStatus === "hired"}
                        className={`px-4 py-2 rounded-md border border-green-200 text-sm font-medium transition-colors duration-150 ${currentStatus === "hired"
                            ? "bg-green-200 text-green-600 cursor-not-allowed"
                            : "bg-green-50 text-green-600 hover:bg-green-100"
                            }`}
                    >
                        {currentStatus === "hired" ? "Hired" : "Hire"}
                    </button>

                    {/* Next steps dropdown */}
                    <div className="relative" ref={nextStepsRef}>
                        <button
                            onClick={() => setNextStepsOpen(!nextStepsOpen)}
                            className="px-4 py-2 rounded-md bg-[#fb923c] text-white text-sm font-medium flex items-center hover:bg-[#f97316] transition-colors duration-150"
                        >
                            Next steps
                            {nextStepsOpen ? (
                                <ChevronDown className="h-4 w-4 ml-1.5 transform rotate-180 transition-transform" />
                            ) : (
                                <ChevronDown className="h-4 w-4 ml-1.5 transition-transform" />
                            )}
                        </button>
                        {nextStepsOpen && (
                            <div className="absolute z-10 left-0 mb-1 w-60 bg-white rounded-md shadow-lg border border-gray-200">
                                {nextStepsOptions.map((option) => (
                                    <button
                                        key={option.id}
                                        className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                                        onClick={() => handleNextStepsAction(option)}
                                    >
                                        {option.icon}
                                        <span>{option.label}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            );
        } else if (status === "rejected") {
            // show dropdown to restore
            const rejectedOptions = [
                { id: "received", label: "Application received" },
                { id: "shortlisted", label: "Shortlisted" },
            ];
            return (
                <div className="ml-auto status-dropdown">
                    <div className="relative status-dropdown">
                        {statusDropdownOpen && (
                            <div className="absolute left-0 mt-9 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-20">
                                <ul className="py-1">
                                    {rejectedOptions.map((opt) => (
                                        <li
                                            key={opt.id}
                                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                                            onClick={() => {
                                                handleChangeStatus(opt.id);
                                                setStatusDropdownOpen(false);
                                            }}
                                        >
                                            {opt.label}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <button
                            onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                            className="px-4 py-2 rounded-md border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors duration-150 flex items-center"
                        >
                            Change status to
                            <ChevronDown className="h-4 w-4 ml-1.5" />
                        </button>
                    </div>
                </div>
            );
        } else {
            return null;
        }
    };

    return (

        loadingMessages ? (
            <div className="flex items-center justify-center h-full">
                <div className="text-center">
                    <div className="custom-loader mx-auto mb-4"></div>
                    <p className="text-gray-600 text-sm">Chat creating...</p>
                </div>
            </div>
        ) : (

            <div className="min-h-screen bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-0 pb-8">

                    <div className="flex fixed top-0 left-0 right-0 z-50 bg-white py-4 px-4 lg:px-10 shadow-lg border-b border-gray-200">



                        {filteredApplicants.length > 0 && (
                            <div className="fixed -bottom-16 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-3xl">
                                <div className="flex items-center justify-between bg-orange-50 border border-orange-200 shadow-md px-8 py-4 rounded-2xl">

                                    {/* Previous Button */}
                                    <button
                                        onClick={() => handleNavigateApplicant("prev")}
                                        disabled={currentApplicantIndex === 0}
                                        className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200
          ${currentApplicantIndex === 0
                                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                                : "bg-white text-orange-600 border border-orange-200 hover:bg-orange-100 hover:shadow-md"
                                            }`}
                                    >
                                        ← Previous
                                    </button>

                                    {/* Counter */}
                                    <div className="text-base font-semibold text-orange-700">
                                        {currentApplicantIndex + 1} / {filteredApplicants.length}
                                    </div>

                                    {/* Next Button */}
                                    <button
                                        onClick={() => handleNavigateApplicant("next")}
                                        disabled={currentApplicantIndex === filteredApplicants.length - 1}
                                        className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200
          ${currentApplicantIndex === filteredApplicants.length - 1
                                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                                : "bg-white text-orange-600 border border-orange-200 hover:bg-orange-100 hover:shadow-md"
                                            }`}
                                    >
                                        Next →
                                    </button>
                                </div>
                            </div>
                        )}



                        <div className="flex gap-x-4 items-center">
                            {(user_id === "null" || user_id === null) && <div className="">
                                <button
                                    onClick={handleBack}
                                    className="flex items-center text-black transition-colors focus:outline-none bg-gray-300 px-2 py-2 rounded-lg"
                                >
                                    <ArrowLeft className="h-5 w-5 mr-2" />
                                    <span className="font-medium">Back</span>
                                </button>
                            </div>}

                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">
                                    Full Profile
                                </h1>
                            </div>



                        </div>



                        {(user_id === "null" || user_id === null) && <div className="ml-auto">
                            {/* {renderActionButtons(applicant_status)} */}
                            {renderActionButtons(currentStatus)}

                        </div>}
                    </div>




                    {/* <div className="grid grid-cols-12 gap-8 pt-32"> */}
                    <div
                        className={`grid grid-cols-12 gap-8 mt-24 transform transition-transform duration-300 ${slideDirection === "next"
                            ? "-translate-x-full opacity-0"
                            : slideDirection === "prev"
                                ? "translate-x-full opacity-0"
                                : "translate-x-0 opacity-100"
                            }`}
                    >

                        {/* Left Sidebar */}
                        <div className="col-span-12 lg:col-span-3">
                            <div className="sticky top-28">
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                    <div className="p-6 pb-4 border-b border-gray-100">
                                        <div className="flex flex-col items-center text-center">
                                            <div className="relative">
                                                <img
                                                    src={
                                                        candidate.photo || "/avatar-placeholder.png"
                                                    }
                                                    alt="Profile"
                                                    className="w-24 h-24 rounded-2xl object-cover mb-4"
                                                />
                                                <button className="absolute bottom-2 right-2 bg-white rounded-full p-1.5 shadow-sm hover:shadow">
                                                    {/* Edit icon can be placed here */}
                                                </button>
                                            </div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                {candidate.name}
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                {candidate.resume_headline}
                                            </p>
                                            <div className="mt-4 flex gap-2">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    Available
                                                </span>
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                    Remote
                                                </span>
                                            </div>
                                            {/* Message and Connect buttons */}
                                            <div className="mt-5  w-full">
                                                {/* <button
                          onClick={handleCLickMessage}
                          className="w-1/2 bg-[#f97316] hover:bg-orange-600 text-white py-2 px-4 rounded-lg transition-colors font-medium text-sm">
                          Message
                        </button> */}
                                            </div>
                                        </div>
                                    </div>
                                    <nav className="flex flex-col p-2">
                                        {[
                                            { id: "summary", label: "Summary", icon: FileText },
                                            {
                                                id: "education",
                                                label: "Education",
                                                icon: GraduationCap,
                                            },
                                            { id: "experience", label: "Experience", icon: Briefcase },
                                            { id: "projects", label: "Projects", icon: Code },
                                            {
                                                id: "onlineProfiles",
                                                label: "Online Profiles",
                                                icon: Globe,
                                            },
                                            { id: "skills", label: "Skills", icon: Brain },
                                            {
                                                id: "certifications",
                                                label: "Certifications",
                                                icon: Award,
                                            },
                                            {
                                                id: "extracurricular",
                                                label: "Extracurricular",
                                                icon: Users,
                                            },
                                            {
                                                id: "languages",
                                                label: "Languages",
                                                icon: LanguagesIcon,
                                            },
                                            {
                                                id: "activities",
                                                label: "Career Preferences",
                                                icon: Users,
                                            },
                                            {
                                                id: "personalDetails",
                                                label: "Personal Details",
                                                icon: User,
                                            },
                                        ].map((item) => {
                                            const Icon = item.icon;
                                            return (
                                                <button
                                                    key={item.id}
                                                    onClick={() => scrollToSection(item.id)}
                                                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeSection === item.id
                                                        ? "bg-orange-50 text-orange-500"
                                                        : "text-gray-600 hover:bg-gray-50"
                                                        }`}
                                                >
                                                    <Icon size={18} />
                                                    {item.label}
                                                </button>
                                            );
                                        })}
                                    </nav>
                                </div>
                            </div>
                        </div>

                        {/* Main Content */}
                        {/* Main Content */}
                        <div className="col-span-12 lg:col-span-9 space-y-6 pb-16">
                            <div ref={sectionRefs.summary} id="summary">
                                {/* Profile Summary */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                Profile Summary
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Your professional story that helps you stand out
                                            </p>
                                        </div>
                                        <button
                                            // onClick={() => window.open(candidate.resume, "_blank")}
                                            onClick={handleViewResume}

                                            className="text-white bg-orange-500 hover:bg-orange-600 px-3 py-2 rounded-md"
                                        >
                                            View Resume
                                        </button>
                                    </div>
                                    <p className="text-gray-600 leading-relaxed">
                                        {candidate.profile_summary || "No summary provided."}
                                    </p>
                                </div>
                            </div>

                            {/* {screeningQuestions && screeningQuestions.length > 0 ? (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Screening Questions
                </h2>
                {screeningQuestions.map((section, sectionIndex) => (
                  <div key={sectionIndex} className="mb-6">
                    {section.title && (
                      <h3 className="text-md font-semibold text-gray-800 mb-3 capitalize">
                        {section.title} Questions
                      </h3>
                    )}
                    {section.subQuestions &&
                      section.subQuestions.map((item, index) => (
                        <div
                          key={index}
                          className={index > 0 ? "mb-4 border-t pt-4" : "mb-4"}
                        >
                          <p className="text-sm text-gray-600 mt-1">
                            Question:{" "}
                            <span className="font-normal">{item.question}</span>
                          </p>
                          <p className="text-sm text-black mt-1">
                            Answer:{" "}
                            <span className="font-semibold">{item.answer}</span>
                          </p>
                        </div>
                      ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">
                <p className="text-sm text-gray-600">
                  No screening questions available.
                </p>
              </div>
            )} */}

                            {/* Resume Preview Section */}
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 h-[550px] overflow-hidden mt-6">
                                {candidate.resume ? (
                                    <iframe
                                        src={candidate.resume}
                                        className="w-full h-full"
                                        title="Resume Preview"
                                        frameBorder="0"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                                        <p>No resume uploaded</p>
                                    </div>
                                )}
                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                                    {/* <p className="text-gray-400 text-sm">
                       Profile will be marked as unlocked
                     </p> */}
                                </div>
                            </div>


                            <div ref={sectionRefs.education} id="education">
                                {/* Education Section */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                Education
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Your academic qualifications and achievements
                                            </p>
                                        </div>
                                        <button className="text-orange-500 hover:text-orange-600">
                                            {/* Add education */}
                                        </button>
                                    </div>
                                    {education && education.length > 0 ? (
                                        <div className="relative">
                                            <div className="absolute top-0 bottom-0 left-6 w-px bg-gray-200"></div>
                                            <div className="space-y-8">
                                                {education.map((edu, index) => (
                                                    <div key={index} className="relative pl-14">
                                                        <div className="absolute left-0 p-2 bg-blue-100 rounded-full">
                                                            <GraduationCap
                                                                size={20}
                                                                className="text-blue-500"
                                                            />
                                                        </div>
                                                        <div>
                                                            <h3 className="text-lg font-semibold text-gray-900">
                                                                {edu.degree || "Degree not specified"}
                                                            </h3>
                                                            <div className="text-sm text-gray-500 mt-1">
                                                                {edu.school_name || "Institution not specified"}
                                                            </div>
                                                            <div className="mt-2 flex items-center gap-4">
                                                                <span className="text-sm font-medium text-gray-900">
                                                                    GPA: {edu.percentage || "Not provided"}
                                                                </span>
                                                                <span className="text-sm text-gray-500">
                                                                    {edu.start_year || "N/A"} - {edu.end_year || "N/A"}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <div className="text-gray-400 mb-3">
                                                <GraduationCap className="mx-auto h-16 w-16" strokeWidth={1} />
                                            </div>
                                            <p className="text-gray-500 text-base font-medium">No education details provided</p>
                                            <p className="text-gray-400 text-sm mt-1">This candidate hasn't added their educational background</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div ref={sectionRefs.experience} id="experience">
                                {/* Work Experience */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                Work Experience
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Your professional journey and achievements
                                            </p>
                                        </div>
                                        <button className="text-orange-500 hover:text-orange-600">
                                            {/* Add experience */}
                                        </button>
                                    </div>
                                    {jobs && jobs.length > 0 ? (
                                        <div className="relative">
                                            <div className="absolute top-0 bottom-0 left-6 w-px bg-gray-200"></div>
                                            <div className="space-y-8">
                                                {jobs.map((job, index) => (
                                                    <div key={index} className="relative pl-14">
                                                        <div className="absolute left-0 p-2 bg-orange-100 rounded-full">
                                                            <Briefcase size={20} className="text-orange-500" />
                                                        </div>
                                                        <div>
                                                            <h3 className="text-lg font-semibold text-gray-900">
                                                                {job.job_title || "Position not specified"}
                                                            </h3>
                                                            <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                                                                <span>{job.company_name || "Company not specified"}</span>
                                                                {job.work_type && (
                                                                    <>
                                                                        <span>•</span>
                                                                        <span>{job.work_type}</span>
                                                                    </>
                                                                )}
                                                                {job.company_location && (
                                                                    <>
                                                                        <span>•</span>
                                                                        <span>{job.company_location}</span>
                                                                    </>
                                                                )}
                                                            </div>
                                                            <div className="text-sm text-gray-500 mt-1">
                                                                {job.start_month && job.start_year ?
                                                                    `${job.start_month}/${job.start_year}` : "Start date not provided"
                                                                } - {" "}
                                                                {job.ongoing
                                                                    ? "Present"
                                                                    : job.end_month && job.end_year ?
                                                                        `${job.end_month}/${job.end_year}` : "End date not provided"
                                                                }
                                                            </div>
                                                            <p className="mt-3 text-gray-600">
                                                                {job.job_description && job.job_description.length > 0
                                                                    ? job.job_description.join(" ")
                                                                    : "No job description provided"
                                                                }
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <div className="text-gray-400 mb-3">
                                                <Briefcase className="mx-auto h-16 w-16" strokeWidth={1} />
                                            </div>
                                            <p className="text-gray-500 text-base font-medium">No work experience added</p>
                                            <p className="text-gray-400 text-sm mt-1">This candidate hasn't provided their professional experience</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div ref={sectionRefs.projects} id="projects">
                                {/* Projects Section */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <div className="flex justify-between items-start mb-8">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                Projects
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Showcase of my professional work and achievements
                                            </p>
                                        </div>
                                    </div>
                                    {projects && projects.length > 0 ? (
                                        <>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                {(showAllProjects ? projects : projects.slice(0, 3)).map(
                                                    (project, index) => (
                                                        <div
                                                            key={index}
                                                            className="group bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg border border-gray-100 flex flex-col"
                                                        >
                                                            <div
                                                                className={`h-3 w-full bg-gradient-to-r ${getProjectColor(
                                                                    index
                                                                )}`}
                                                            ></div>
                                                            <div className="p-6 flex-1 flex flex-col">
                                                                <div className="flex items-start justify-between mb-3">
                                                                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                                                                        {project.title || "Project title not provided"}
                                                                    </h3>
                                                                    <Bookmark
                                                                        size={18}
                                                                        className="text-gray-300 group-hover:text-gray-400 transition-colors"
                                                                        strokeWidth={1.5}
                                                                    />
                                                                </div>
                                                                <p className="text-gray-600 text-sm mb-4 flex-1">
                                                                    {project.description || "No project description available"}
                                                                </p>
                                                                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                                                                    <div className="flex items-center text-sm text-gray-500">
                                                                        <Code size={14} className="mr-1" />
                                                                        <span>Project</span>
                                                                    </div>
                                                                    {project.link ? (
                                                                        <a
                                                                            href={project.link}
                                                                            target="_blank"
                                                                            rel="noopener noreferrer"
                                                                            className="flex items-center gap-1 text-sm font-medium px-3 py-1.5 rounded-lg bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors"
                                                                        >
                                                                            <span>View Details</span>
                                                                            <ExternalLink size={14} />
                                                                        </a>
                                                                    ) : (
                                                                        <span className="text-xs text-gray-400 italic">No link provided</span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                            {projects.length > 3 && (
                                                <button
                                                    onClick={() => setShowAllProjects(!showAllProjects)}
                                                    className="mt-8 flex items-center gap-1 mx-auto px-5 py-2.5 rounded-lg text-sm font-medium bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors"
                                                >
                                                    <span>
                                                        {showAllProjects ? "Show Less" : "Show More Projects"}
                                                    </span>
                                                    {showAllProjects ? (
                                                        <ChevronUp size={16} />
                                                    ) : (
                                                        <ChevronDown size={16} />
                                                    )}
                                                </button>
                                            )}
                                        </>
                                    ) : (
                                        <div className="text-center py-12">
                                            <div className="text-gray-400 mb-3">
                                                <Code className="mx-auto h-16 w-16" strokeWidth={1} />
                                            </div>
                                            <p className="text-gray-500 text-base font-medium">No projects showcased</p>
                                            <p className="text-gray-400 text-sm mt-1">This candidate hasn't added any projects to their portfolio</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div ref={sectionRefs.onlineProfiles} id="onlineProfiles">
                                {/* Online Profiles Section */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                Online Profiles
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Connect with me across various professional platforms
                                            </p>
                                        </div>
                                    </div>
                                    {onlineProfiles && onlineProfiles.length > 0 ? (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {onlineProfiles.map((profile, index) => {
                                                // Get the icon component based on the platform.
                                                // If no matching icon is found, fallback to ExternalLink.
                                                const IconComponent =
                                                    SocialIcons[profile.platform] ||
                                                    SocialIcons.ExternalLink;
                                                return (
                                                    <a
                                                        key={index}
                                                        href={profile.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="group flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300 hover:border-gray-200"
                                                    >
                                                        <div className="p-3 rounded-lg bg-gray-500 text-white transition-colors duration-300">
                                                            <IconComponent size={20} />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <h3 className="font-medium text-gray-900">
                                                                {profile.platform || "Platform not specified"}
                                                            </h3>
                                                            <p className="text-sm text-gray-500 truncate">
                                                                {profile.url ? profile.url.replace(/(^\w+:|^)\/\//, "") : "URL not provided"}
                                                            </p>
                                                        </div>
                                                        <div className="text-gray-400 group-hover:text-gray-600 transition-colors">
                                                            <SocialIcons.ExternalLink size={16} />
                                                        </div>
                                                    </a>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <div className="text-gray-400 mb-3">
                                                <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                                </svg>
                                            </div>
                                            <p className="text-gray-500 text-base font-medium">No online profiles linked</p>
                                            <p className="text-gray-400 text-sm mt-1">This candidate hasn't connected their professional profiles</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div ref={sectionRefs.skills} id="skills">
                                {/* Skills & Expertise Section */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                Skills & Expertise
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Your technical and professional competencies
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        {(showAllSkills ? skills : skills.slice(0, 6)).map(
                                            (skill, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full"
                                                >
                                                    <span className="text-orange-800 font-medium">
                                                        {skill}
                                                    </span>
                                                </div>
                                            )
                                        )}
                                    </div>
                                    {skills.length > 6 && (
                                        <button
                                            onClick={() => setShowAllSkills(!showAllSkills)}
                                            className="mt-6 text-orange-500 hover:text-orange-600 text-sm font-medium"
                                        >
                                            {showAllSkills ? "Show Less" : "Show More Skills"}
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div ref={sectionRefs.certifications} id="certifications">
                                {/* Certifications Section */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                Certifications
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Your professional certifications and achievements
                                            </p>
                                        </div>
                                        <button className="text-orange-500 hover:text-orange-600">
                                            {/* Add certification */}
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {certifications &&
                                            certifications.slice(0, 4).map((cert, index) => (
                                                <div
                                                    key={index}
                                                    className="p-4 rounded-xl border border-gray-100 hover:shadow-sm transition-shadow bg-gradient-to-br from-orange-50/50 to-transparent"
                                                >
                                                    <div className="flex items-start gap-3">
                                                        <div className="p-2 bg-orange-100 rounded-lg">
                                                            <Award size={20} className="text-orange-500" />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-medium text-gray-900">
                                                                {cert.certification_name}
                                                            </h3>
                                                            <p className="text-sm text-gray-500 mt-1">
                                                                {cert.issuing_organization}
                                                            </p>
                                                            <p className="text-sm text-gray-500 mt-1">
                                                                Issued: {new Date(cert.issue_date).getFullYear()}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                    {certifications && certifications.length > 4 && (
                                        <button
                                            onClick={() =>
                                                setShowAllCertifications(!showAllCertifications)
                                            }
                                            className="mt-6 text-orange-500 hover:text-orange-600 text-sm font-medium"
                                        >
                                            {showAllCertifications
                                                ? "Show Less"
                                                : "Show More Certifications"}
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div ref={sectionRefs.extracurricular} id="extracurricular">
                                {/* Extracurricular Activities Section */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                Extracurricular Activities
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Leadership roles and interests beyond professional work
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        {(showAllExtracurricular
                                            ? extraCurricularActivities
                                            : extraCurricularActivities.slice(0, 2)
                                        ).map((activity, index) => (
                                            <div
                                                key={index}
                                                className="relative pl-8 pb-6 border-l-2 border-gray-100 hover:border-orange-200 transition-colors group"
                                            >
                                                <div className="absolute left-0 top-0 transform -translate-x-1/2 w-5 h-5 rounded-full bg-orange-100 border-2 border-orange-300 group-hover:bg-orange-200 transition-colors"></div>
                                                <div className="bg-white rounded-xl p-5 shadow-sm hover:shadow transition-shadow border border-gray-100">
                                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
                                                        <h3 className="text-lg font-semibold text-gray-900">
                                                            {activity.activity_name}
                                                        </h3>
                                                        {activity.ongoing && (
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                                Currently Active
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex flex-col sm:flex-row sm:items-center text-sm text-gray-500 gap-2 sm:gap-4 mb-3">
                                                        <span className="font-medium">
                                                            {activity.organization}
                                                        </span>
                                                        <span className="hidden sm:block">•</span>
                                                        <span>
                                                            {activity.start_date} -{" "}
                                                            {activity.ongoing ? "Present" : activity.end_date}
                                                        </span>
                                                    </div>
                                                    <p className="text-gray-600 mt-2">
                                                        {activity.description}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {extraCurricularActivities &&
                                        extraCurricularActivities.length > 2 && (
                                            <button
                                                onClick={() =>
                                                    setShowAllExtracurricular(!showAllExtracurricular)
                                                }
                                                className="mt-6 flex items-center gap-1 mx-auto px-5 py-2.5 rounded-lg text-sm font-medium bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors"
                                            >
                                                <span>
                                                    {showAllExtracurricular
                                                        ? "Show Less"
                                                        : "Show More Activities"}
                                                </span>
                                                {showAllExtracurricular ? (
                                                    <ChevronUp size={16} />
                                                ) : (
                                                    <ChevronDown size={16} />
                                                )}
                                            </button>
                                        )}
                                </div>
                            </div>

                            <div ref={sectionRefs.languages} id="languages">
                                {/* Languages Section */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                Languages
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Your linguistic abilities and communication skills
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                        {languages &&
                                            languages.map((lang, index) => (
                                                <div
                                                    key={index}
                                                    className="p-4 rounded-xl border border-gray-100 bg-gradient-to-br from-blue-50/50 to-transparent"
                                                >
                                                    <h3 className="font-medium text-gray-900">{lang}</h3>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        {lang === "English"
                                                            ? "Professional Working Proficiency"
                                                            : "Native or Bilingual Proficiency"}
                                                    </p>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            </div>

                            <div ref={sectionRefs.activities} id="activities">
                                {/* Career Preferences Section */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">
                                                Career Preferences
                                            </h2>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Define your career aspirations and preferences
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="text-sm font-medium text-gray-700">
                                                Current Field
                                            </label>
                                            <p className="mt-1 text-gray-900">
                                                {careerProfile.current_industry || "N/A"}
                                            </p>
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium text-gray-700">
                                                Preferred Job
                                            </label>
                                            <p className="mt-1 text-gray-900">
                                                {careerProfile.preferred_job || "N/A"}
                                            </p>
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="text-sm font-medium text-gray-700">
                                                Preferred Locations
                                            </label>
                                            <div className="mt-2 flex flex-wrap gap-2">
                                                {(careerProfile.preferred_locations || ["N/A"]).map(
                                                    (location, index) => (
                                                        <span
                                                            key={index}
                                                            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                                                        >
                                                            {location}
                                                        </span>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div ref={sectionRefs.personalDetails} id="personalDetails">
                                {/* Personal Details Section */}
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
                                    <div className="flex justify-between items-start mb-4 sm:mb-6">
                                        <div>
                                            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                                                Personal Details
                                            </h2>
                                            <p className="text-xs sm:text-sm text-gray-500 mt-0.5 sm:mt-1">
                                                Basic information and personal background
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-x-8 sm:gap-y-6">
                                        <div className="bg-gray-50 rounded-xl p-3 sm:p-4 group hover:bg-orange-50 transition-colors">
                                            <div className="flex items-start gap-2 sm:gap-3">
                                                <div className="p-1.5 sm:p-2 bg-white rounded-lg shadow-sm group-hover:bg-orange-100 transition-colors">
                                                    <Calendar
                                                        size={16}
                                                        className="text-gray-600 group-hover:text-orange-500 transition-colors"
                                                    />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs sm:text-sm font-medium text-gray-500">
                                                        Date of Birth
                                                    </p>
                                                    <p className="mt-0.5 sm:mt-1 text-sm sm:text-base text-gray-900 break-words">
                                                        {formatDate(personalDetails.date_of_birth)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 rounded-xl p-3 sm:p-4 group hover:bg-orange-50 transition-colors">
                                            <div className="flex items-start gap-2 sm:gap-3">
                                                <div className="p-1.5 sm:p-2 bg-white rounded-lg shadow-sm group-hover:bg-orange-100 transition-colors">
                                                    <User
                                                        size={16}
                                                        className="text-gray-600 group-hover:text-orange-500 transition-colors"
                                                    />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs sm:text-sm font-medium text-gray-500">
                                                        Marital Status
                                                    </p>
                                                    <p className="mt-0.5 sm:mt-1 text-sm sm:text-base text-gray-900 break-words">
                                                        {personalDetails.marital_status}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 rounded-xl p-3 sm:p-4 group hover:bg-orange-50 transition-colors">
                                            <div className="flex items-start gap-2 sm:gap-3">
                                                <div className="p-1.5 sm:p-2 bg-white rounded-lg shadow-sm group-hover:bg-orange-100 transition-colors">
                                                    <Globe
                                                        size={16}
                                                        className="text-gray-600 group-hover:text-orange-500 transition-colors"
                                                    />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs sm:text-sm font-medium text-gray-500">
                                                        Nationality
                                                    </p>
                                                    <p className="mt-0.5 sm:mt-1 text-sm sm:text-base text-gray-900 break-words">
                                                        {personalDetails.nationality}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-gray-50 rounded-xl p-3 sm:p-4 group hover:bg-orange-50 transition-colors">
                                            <div className="flex items-start gap-2 sm:gap-3">
                                                <div className="p-1.5 sm:p-2 bg-white rounded-lg shadow-sm group-hover:bg-orange-100 transition-colors">
                                                    <Briefcase
                                                        size={16}
                                                        className="text-gray-600 group-hover:text-orange-500 transition-colors"
                                                    />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs sm:text-sm font-medium text-gray-500">
                                                        Career Break
                                                    </p>
                                                    <p className="mt-0.5 sm:mt-1 text-sm sm:text-base text-gray-900 break-words">
                                                        {personalDetails.career_break}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-span-1 md:col-span-2 bg-gray-50 rounded-xl p-3 sm:p-4 group hover:bg-orange-50 transition-colors">
                                            <div className="flex items-start gap-2 sm:gap-3">
                                                <div className="p-1.5 sm:p-2 bg-white rounded-lg shadow-sm group-hover:bg-orange-100 transition-colors flex-shrink-0">
                                                    <MapPin
                                                        size={16}
                                                        className="text-gray-600 group-hover:text-orange-500 transition-colors"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center justify-between flex-wrap">
                                                        <p className="text-xs sm:text-sm font-medium text-gray-500">
                                                            Address
                                                        </p>
                                                        {personalDetails.address && (
                                                            <button
                                                                onClick={() =>
                                                                    setShowFullAddress(!showFullAddress)
                                                                }
                                                                className="text-orange-500 hover:text-orange-600 text-xs font-medium focus:outline-none ml-auto mt-0.5 sm:mt-0"
                                                            >
                                                                {/* {showFullAddress ? "Show Less" : "Show Full"} */}
                                                            </button>
                                                        )}
                                                    </div>
                                                    {showFullAddress ? (
                                                        <p className="mt-0.5 sm:mt-1 text-sm sm:text-base text-gray-900 break-words">
                                                            {personalDetails.address}
                                                        </p>
                                                    ) : (
                                                        <p className="mt-0.5 sm:mt-1 text-sm sm:text-base text-gray-900 break-words">
                                                            {personalDetails.address}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 sm:mt-6 text-center">
                                        <p className="text-xs text-gray-400">
                                            <span className="inline-block mr-1">🔒</span>
                                            Your personal details are only visible to employers you
                                            apply to
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {isAssignmentModalOpen && (
                    <SendAssignmentModal
                        isOpen={isAssignmentModalOpen}
                        onClose={() => setIsAssignmentModalOpen(false)}
                        applicantName={applicant_name}
                        applicantId={applicant_id}
                        onSuccess={() => {
                            toast.success("Assignment sent successfully!");
                        }}
                    />
                )}
                {isInterviewModalOpen && (
                    <ScheduleInterviewModal
                        isOpen={isInterviewModalOpen}
                        onClose={() => setIsInterviewModalOpen(false)}
                        applicantName={applicant_name}
                        applicantId={applicant_id}
                        onSuccess={() => {
                            toast.success("Interview scheduled successfully!");
                        }}
                    />
                )}
                {isNotesModalOpen && (
                    <NotesModal
                        applicantId={applicant_id}
                        isOpen={isNotesModalOpen}
                        onClose={() => setIsNotesModalOpen(false)}
                        applicantName={applicant_name}
                    />
                )}


                <ToastContainer position="top-right" autoClose={3000} hideProgressBar />

            </div>
        )
    );
};

export default ViewFullProfile;
