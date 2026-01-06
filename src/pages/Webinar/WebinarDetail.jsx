import React, { useState, useEffect } from 'react';
import { ArrowLeft, User, Calendar, Mail, Phone, Save, Edit3 } from 'lucide-react';

const WebinarDetail = ({ webinarDate, onBack }) => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [noteText, setNoteText] = useState('');
  const [editingIntent, setEditingIntent] = useState(null); // { candidateId, intentType }
  const [intentValue, setIntentValue] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(null); // { candidateId, statusType }
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5); // Show 10 candidates per page
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    confirmed: 'all',      // 'all', 'yes', 'no'
    attended: 'all',       // 'all', 'yes', 'no'
    converted: 'all',      // 'all', 'yes', 'no'
    sortOrder: 'desc'      // 'asc', 'desc'
  });
  // Pagination logic
  // const indexOfLastItem = currentPage * itemsPerPage;
  // const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  // const currentCandidates = candidates.slice(indexOfFirstItem, indexOfLastItem);
  // const totalPages = Math.ceil(candidates.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  // Apply filters and sorting
  const filteredCandidates = candidates.filter(candidate => {
    // Filter by confirmed
    if (filters.confirmed === 'yes' && candidate.confirmed !== 1) return false;
    if (filters.confirmed === 'no' && candidate.confirmed === 1) return false;

    // Filter by attended
    if (filters.attended === 'yes' && candidate.attended !== 1) return false;
    if (filters.attended === 'no' && candidate.attended === 1) return false;

    // Filter by converted
    if (filters.converted === 'yes' && candidate.converted !== 1) return false;
    if (filters.converted === 'no' && candidate.converted === 1) return false;

    return true;
  }).sort((a, b) => {
    const dateA = new Date(a.registration_date);
    const dateB = new Date(b.registration_date);
    return filters.sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
  });

  // Update pagination to use filteredCandidates instead of candidates
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCandidates = filteredCandidates.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);


  const FilterBar = () => {
    const activeFiltersCount = Object.values(filters).filter(
      (val, idx) => idx < 3 && val !== 'all'
    ).length;

    const resetFilters = () => {
      setFilters({
        confirmed: 'all',
        attended: 'all',
        converted: 'all',
        sortOrder: 'desc'
      });
      setCurrentPage(1);
    };

    return (
      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            {activeFiltersCount > 0 && (
              <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">
                {activeFiltersCount} active
              </span>
            )}
          </div>

          {activeFiltersCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reset All
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Confirmed Filter */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              Confirmed Status
            </label>
            <select
              value={filters.confirmed}
              onChange={(e) => {
                setFilters(prev => ({ ...prev, confirmed: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
            >
              <option value="all">All</option>
              <option value="yes">✓ Confirmed</option>
              <option value="no">✗ Not Confirmed</option>
            </select>
          </div>

          {/* Attended Filter */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              Attended Status
            </label>
            <select
              value={filters.attended}
              onChange={(e) => {
                setFilters(prev => ({ ...prev, attended: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none bg-white"
            >
              <option value="all">All</option>
              <option value="yes">✓ Attended</option>
              <option value="no">✗ Not Attended</option>
            </select>
          </div>

          {/* Converted Filter */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              Converted Status
            </label>
            <select
              value={filters.converted}
              onChange={(e) => {
                setFilters(prev => ({ ...prev, converted: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none bg-white"
            >
              <option value="all">All</option>
              <option value="yes">✓ Converted</option>
              <option value="no">✗ Not Converted</option>
            </select>
          </div>

          {/* Sort Order */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              Registration Date
            </label>
            <select
              value={filters.sortOrder}
              onChange={(e) => {
                setFilters(prev => ({ ...prev, sortOrder: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none bg-white"
            >
              <option value="desc">↓ Newest First</option>
              <option value="asc">↑ Oldest First</option>
            </select>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mt-4 pt-3 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-indigo-600">{filteredCandidates.length}</span> of{' '}
            <span className="font-semibold text-gray-900">{candidates.length}</span> candidates
          </p>
        </div>
      </div>
    );
  };

  const handleDisabledClick = (message) => {
    showToast(message, 'error');
  };


  useEffect(() => {
    if (webinarDate) {
      fetchCandidates();
      setCurrentPage(1);
    }
  }, [webinarDate]);

  const handleRowClick = (candidate) => {
    setSelectedCandidate(candidate);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCandidate(null);
  };

  const getStatusIcon = (status) => {
    return status === 1 ? (
      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
        </svg>
      </div>
    ) : (
      <div className="w-8 h-8 rounded-full border-2 border-gray-300 bg-gray-100" />
    );
  };
  const fetchCandidates = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams({
        webinar_date: webinarDate,
        confirmed: filters.confirmed,
        attended: filters.attended,
        converted: filters.converted,
        sort_order: filters.sortOrder
      });

      const response = await fetch(
        `https://campus.internshipstudio.com/api/webinars/details.php?${queryParams.toString()}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('tpo_token')}`,
          },
        }
      );
      const data = await response.json();

      if (data.success) {
        setCandidates(data.data);
      }
    } catch (error) {
      console.error('Error fetching candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditNote = (candidateId, currentNote) => {
    setEditingNoteId(candidateId);
    setNoteText(currentNote || '');
  };

  const handleEditIntent = (candidateId, intentType, currentValue) => {
    setEditingIntent({ candidateId, intentType });
    setIntentValue(currentValue || 'medium');
  };




  const handleStatusToggle = async (candidateId, statusType, currentValue) => {
    const candidate = candidates.find(c => c.id === candidateId);

    // 🔒 UNCHECK ORDER VALIDATION
    if (statusType === 'confirmed' && currentValue === true && candidate.attended === 1) {
      showToast('Please uncheck Attended first', 'error');
      return;
    }

    if (statusType === 'attended' && currentValue === true && candidate.converted === 1) {
      showToast('Please uncheck Converted first', 'error');
      return;
    }

    try {
      setUpdatingStatus({ candidateId, statusType });

      const response = await fetch(
        'https://campus.internshipstudio.com/api/webinars/update_status.php',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('tpo_token')}`,
          },
          body: JSON.stringify({
            candidate_id: candidateId,
            status_type: statusType,
            status_value: currentValue ? 0 : 1,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? { ...c, [statusType]: currentValue ? 0 : 1 }
              : c
          )
        );

        const labels = {
          confirmed: 'Confirmed',
          attended: 'Attended',
          converted: 'Converted',
        };

        showToast(
          `Status ${currentValue ? 'unmarked as' : 'marked as'} ${labels[statusType]}`,
          'success'
        );
      } else {
        showToast(data.message || 'Failed to update status', 'error');
      }
    } catch (err) {
      showToast('Network error. Please try again.', 'error');
    } finally {
      setUpdatingStatus(null);
    }
  };


  const handleSaveIntent = async (candidateId, intentType, value) => {

    try {
      const response = await fetch('https://campus.internshipstudio.com/api/webinars/update_intent.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('tpo_token')}`,
        },
        body: JSON.stringify({
          candidate_id: candidateId,
          intent_type: intentType,
          // intent_value: intentValue,
          intent_value: value,

        }),
      });

      const data = await response.json();

      if (data.success) {
        // setCandidates(prevCandidates =>
        //   prevCandidates.map(candidate =>
        //     candidate.id === candidateId
        //       ? { ...candidate, [intentType]: intentValue }
        //       : candidate
        //   )
        // );
        // setEditingIntent(null);
        // setIntentValue('');


        setCandidates(prev =>
          prev.map(c =>
            c.id === candidateId ? { ...c, [intentType]: value } : c
          )
        );
        showToast('Intent updated successfully');

      }
    } catch (error) {
      console.error('Error updating intent:', error);
    }
  };

  const handleCancelIntent = () => {
    setEditingIntent(null);
    setIntentValue('');
  };



  const renderIntentCell = (candidate, intentType) => {
    const currentValue = candidate[intentType] || 'N/A';

    return (
      //       <select
      //         onFocus={(e) => {
      //           e.target.classList.remove(
      //             'bg-emerald-100', 'bg-yellow-100', 'bg-red-100', 'bg-blue-50'
      //           );
      //           e.target.classList.add('bg-white', 'text-gray-800');
      //         }}
      //         onBlur={(e) => {
      //           e.target.className = e.target.dataset.originalClass;
      //         }}
      //         value={currentValue}
      //         onChange={(e) =>
      //           handleSaveIntent(candidate.id, intentType, e.target.value)
      //         }
      //         // className={`px-3 py-1.5 rounded-full text-xs font-semibold border outline-none cursor-pointer
      //         data-original-class={`px-3 py-1.5 rounded-full text-xs font-semibold border outline-none cursor-pointer

      //         ${currentValue === 'high'
      //             ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
      //             : currentValue === 'medium'
      //               ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
      //               : currentValue === 'low'
      //                 ? 'bg-red-100 text-red-700 border-red-300'
      //                 : currentValue === 'N/A'
      //                   ? 'bg-blue-50 text-blue-600 border-blue-200'
      //                   : 'bg-gray-100 text-gray-600 border-gray-300'
      //           }
      // `}
      //       >
      //   <select
      //     onMouseDown={(e) => {
      //       e.currentTarget.style.backgroundColor = '#ffffff';
      //       e.currentTarget.style.color = '#1f2937';
      //     }}
      //     onBlur={(e) => {
      //       e.currentTarget.removeAttribute('style');
      //     }}
      //     value={currentValue}
      //     onChange={(e) =>
      //       handleSaveIntent(candidate.id, intentType, e.target.value)
      //     }
      //     className={`px-3 py-1.5 rounded-full text-xs font-semibold border outline-none cursor-pointer
      // ${currentValue === 'high'
      //         ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
      //         : currentValue === 'medium'
      //           ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
      //           : currentValue === 'low'
      //             ? 'bg-red-100 text-red-700 border-red-300'
      //             : currentValue === 'N/A'
      //               ? 'bg-blue-50 text-blue-600 border-blue-200'
      //               : ''
      //       }`}
      //   >

      //     <option value="N/A">N/A</option>
      //     <option value="high">High</option>
      //     <option value="medium">Medium</option>
      //     <option value="low">Low</option>
      //   </select>
      <div
        className={`inline-flex rounded-full border px-1
    ${currentValue === 'high'
            ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
            : currentValue === 'medium'
              ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
              : currentValue === 'low'
                ? 'bg-red-100 text-red-700 border-red-300'
                : 'bg-blue-50 text-blue-600 border-blue-200'
          }
  `}
      >
        <select
          className="bg-transparent px-2 py-1 text-xs font-semibold outline-none cursor-pointer"
          value={currentValue}
          onChange={(e) =>
            handleSaveIntent(candidate.id, intentType, e.target.value)
          }
        >
          <option value="N/A">N/A</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

    );
  };

  const handleSaveNote = async (candidateId) => {
    try {
      setSavingNote(true);
      const response = await fetch('https://campus.internshipstudio.com/api/webinars/update_note.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('tpo_token')}`,
        },
        body: JSON.stringify({
          candidate_id: candidateId,
          notes: noteText,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setCandidates(prevCandidates =>
          prevCandidates.map(candidate =>
            candidate.id === candidateId
              ? { ...candidate, notes: noteText }
              : candidate
          )
        );
        setEditingNoteId(null);
        setNoteText('');
      }
    } catch (error) {
      console.error('Error updating note:', error);
    } finally {
      setSavingNote(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingNoteId(null);
    setNoteText('');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${type === 'success' ? 'bg-green-500' : 'bg-red-500'
      } text-white font-medium max-w-md`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }


  // const CandidateModal = () => {
  //   if (!isModalOpen || !selectedCandidate) return null;

  //   return (
  //     <div
  //       className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
  //       onClick={closeModal}
  //     >
  //       <div
  //         className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
  //         onClick={(e) => e.stopPropagation()}
  //       >
  //         {/* Header */}
  //         <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-6 rounded-t-2xl">
  //           <div className="flex justify-between items-start">
  //             <div className="flex items-center gap-4">
  //               <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-indigo-600 font-bold text-xl shadow-lg">
  //                 {selectedCandidate.first_name.charAt(0)}{selectedCandidate.last_name.charAt(0)}
  //               </div>
  //               <div>
  //                 <h2 className="text-2xl font-bold text-white">
  //                   {selectedCandidate.first_name} {selectedCandidate.last_name}
  //                 </h2>
  //                 <p className="text-indigo-100 text-sm mt-1">{selectedCandidate.email}</p>
  //               </div>
  //             </div>
  //             <button
  //               onClick={closeModal}
  //               className="text-white hover:bg-indigo-500 rounded-full p-2 transition-colors"
  //             >
  //               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
  //               </svg>
  //             </button>
  //           </div>
  //         </div>

  //         {/* Status Steps */}
  //         <div className="px-6 py-8 bg-gray-50">
  //           <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">Candidate Journey</h3>
  //           <div className="flex justify-between items-center relative max-w-2xl mx-auto">
  //             {/* Progress Line */}
  //             <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200" style={{ zIndex: 0 }}>
  //               <div
  //                 className="h-full bg-green-500 transition-all duration-500"
  //                 style={{
  //                   width: selectedCandidate.converted === 1 ? '100%' :
  //                     selectedCandidate.attended === 1 ? '66%' :
  //                       selectedCandidate.confirmed === 1 ? '33%' : '0%'
  //                 }}
  //               />
  //             </div>

  //             {/* Steps */}
  //             <div className="flex justify-between w-full relative" style={{ zIndex: 1 }}>
  //               {/* Confirmed */}
  //               <div className="flex flex-col items-center bg-gray-50 px-2">
  //                 {getStatusIcon(selectedCandidate.confirmed)}
  //                 <span className={`mt-2 text-sm font-medium ${selectedCandidate.confirmed === 1 ? 'text-green-600' : 'text-gray-500'}`}>
  //                   Confirmed
  //                 </span>
  //                 <span className="text-xs text-gray-400 mt-1">
  //                   {selectedCandidate.confirmed === 1 ? 'Complete' : 'Pending'}
  //                 </span>
  //               </div>

  //               {/* Attended */}
  //               <div className="flex flex-col items-center bg-gray-50 px-2">
  //                 {getStatusIcon(selectedCandidate.attended)}
  //                 <span className={`mt-2 text-sm font-medium ${selectedCandidate.attended === 1 ? 'text-green-600' : 'text-gray-500'}`}>
  //                   Attended
  //                 </span>
  //                 <span className="text-xs text-gray-400 mt-1">
  //                   {selectedCandidate.attended === 1 ? 'Complete' : 'Pending'}
  //                 </span>
  //               </div>

  //               {/* Converted */}
  //               <div className="flex flex-col items-center bg-gray-50 px-2">
  //                 {getStatusIcon(selectedCandidate.converted)}
  //                 <span className={`mt-2 text-sm font-medium ${selectedCandidate.converted === 1 ? 'text-green-600' : 'text-gray-500'}`}>
  //                   Converted
  //                 </span>
  //                 <span className="text-xs text-gray-400 mt-1">
  //                   {selectedCandidate.converted === 1 ? 'Complete' : 'Pending'}
  //                 </span>
  //               </div>
  //             </div>
  //           </div>
  //         </div>

  //         {/* Details Grid */}
  //         <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
  //           {/* Contact Information */}
  //           <div className="space-y-4">
  //             <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Contact Information</h3>

  //             <div className="flex items-start gap-3">
  //               <Mail className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
  //               <div>
  //                 <p className="text-xs text-gray-500 uppercase">Email</p>
  //                 <p className="text-sm font-medium text-gray-900">{selectedCandidate.email}</p>
  //               </div>
  //             </div>

  //             <div className="flex items-start gap-3">
  //               <Phone className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
  //               <div>
  //                 <p className="text-xs text-gray-500 uppercase">Phone</p>
  //                 <p className="text-sm font-medium text-gray-900">{selectedCandidate.mobile_number}</p>
  //               </div>
  //             </div>

  //             <div className="flex items-start gap-3">
  //               <Calendar className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
  //               <div>
  //                 <p className="text-xs text-gray-500 uppercase">Registration Date</p>
  //                 <p className="text-sm font-medium text-gray-900">{formatDate(selectedCandidate.registration_date)}</p>
  //               </div>
  //             </div>

  //             {selectedCandidate.availability && (
  //               <div className="flex items-start gap-3">
  //                 <div className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0">
  //                   <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  //                   </svg>
  //                 </div>
  //                 <div>
  //                   <p className="text-xs text-gray-500 uppercase">Availability</p>
  //                   <p className="text-sm font-medium text-gray-900 capitalize">{selectedCandidate.availability}</p>
  //                 </div>
  //               </div>
  //             )}
  //           </div>

  //           {/* Intent Levels */}
  //           <div className="space-y-4">
  //             <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Intent Levels</h3>

  //             <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
  //               <span className="text-sm font-medium text-gray-700">Pre-Webinar Intent</span>
  //               <span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedCandidate.pre_intent === 'high' ? 'bg-emerald-100 text-emerald-700' :
  //                 selectedCandidate.pre_intent === 'medium' ? 'bg-yellow-100 text-yellow-700' :
  //                   selectedCandidate.pre_intent === 'low' ? 'bg-red-100 text-red-700' :
  //                     'bg-blue-50 text-blue-600'
  //                 }`}>
  //                 {selectedCandidate.pre_intent || 'N/A'}
  //               </span>
  //             </div>

  //             <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
  //               <span className="text-sm font-medium text-gray-700">Webinar Intent</span>
  //               <span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedCandidate.webinar_intent === 'high' ? 'bg-emerald-100 text-emerald-700' :
  //                 selectedCandidate.webinar_intent === 'medium' ? 'bg-yellow-100 text-yellow-700' :
  //                   selectedCandidate.webinar_intent === 'low' ? 'bg-red-100 text-red-700' :
  //                     'bg-blue-50 text-blue-600'
  //                 }`}>
  //                 {selectedCandidate.webinar_intent || 'N/A'}
  //               </span>
  //             </div>

  //             <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
  //               <span className="text-sm font-medium text-gray-700">Post-Webinar Intent</span>
  //               <span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedCandidate.post_intent === 'high' ? 'bg-emerald-100 text-emerald-700' :
  //                 selectedCandidate.post_intent === 'medium' ? 'bg-yellow-100 text-yellow-700' :
  //                   selectedCandidate.post_intent === 'low' ? 'bg-red-100 text-red-700' :
  //                     'bg-blue-50 text-blue-600'
  //                 }`}>
  //                 {selectedCandidate.post_intent || 'N/A'}
  //               </span>
  //             </div>
  //           </div>

  //           {/* Additional Details */}
  //           {/* Additional Details */}
  //           {(selectedCandidate.reason || selectedCandidate.interest || selectedCandidate.familiarity || selectedCandidate.resume_url) && (
  //             <div className="space-y-4 md:col-span-2">
  //               <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Additional Information</h3>

  //               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  //                 {selectedCandidate.reason && (
  //                   <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
  //                     <div className="flex items-start gap-2">
  //                       <svg className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  //                       </svg>
  //                       <div className="flex-1">
  //                         <p className="text-xs text-indigo-700 uppercase font-semibold mb-1">Reason for Interest</p>
  //                         <p className="text-sm text-gray-800">{selectedCandidate.reason}</p>
  //                       </div>
  //                     </div>
  //                   </div>
  //                 )}

  //                 {selectedCandidate.interest && (
  //                   <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
  //                     <div className="flex items-start gap-2">
  //                       <svg className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  //                       </svg>
  //                       <div className="flex-1">
  //                         <p className="text-xs text-purple-700 uppercase font-semibold mb-1">Areas of Interest</p>
  //                         <p className="text-sm text-gray-800">{selectedCandidate.interest}</p>
  //                       </div>
  //                     </div>
  //                   </div>
  //                 )}

  //                 {selectedCandidate.familiarity && (
  //                   <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
  //                     <div className="flex items-start gap-2">
  //                       <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  //                       </svg>
  //                       <div className="flex-1">
  //                         <p className="text-xs text-green-700 uppercase font-semibold mb-1">Familiarity Level</p>
  //                         <p className="text-sm text-gray-800 capitalize">{selectedCandidate.familiarity}</p>
  //                       </div>
  //                     </div>
  //                   </div>
  //                 )}

  //                 {selectedCandidate.resume_url && (
  //                   <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-200">
  //                     <div className="flex items-start gap-2">
  //                       <svg className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  //                       </svg>
  //                       <div className="flex-1">
  //                         <p className="text-xs text-amber-700 uppercase font-semibold mb-1">Resume</p>
  //                         <a
  //                           href={selectedCandidate.resume_url}
  //                           target="_blank"
  //                           rel="noopener noreferrer"
  //                           className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium mt-1"
  //                         >
  //                           View Resume
  //                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  //                           </svg>
  //                         </a>
  //                       </div>
  //                     </div>
  //                   </div>
  //                 )}
  //               </div>
  //             </div>
  //           )}

  //           {/* Notes */}
  //           {selectedCandidate.notes && (
  //             <div className="md:col-span-2">
  //               <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-3">Notes</h3>
  //               <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
  //                 <p className="text-sm text-gray-700 whitespace-pre-wrap">{selectedCandidate.notes}</p>
  //               </div>
  //             </div>
  //           )}
  //         </div>

  //         {/* Footer Actions */}
  //         <div className="p-6 bg-gray-50 rounded-b-2xl flex justify-between items-center border-t">
  //           <button
  //             onClick={() => {
  //               if (selectedCandidate.is_present === 1) {
  //                 window.open(`/users/profile/${selectedCandidate.user_id}`, '_blank');
  //               }
  //             }}
  //             disabled={selectedCandidate.is_present !== 1}
  //             className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCandidate.is_present === 1
  //               ? 'bg-indigo-600 text-white hover:bg-indigo-700'
  //               : 'bg-gray-300 text-gray-500 cursor-not-allowed'
  //               }`}
  //           >
  //             <User className="w-4 h-4" />
  //             View Full Profile
  //           </button>

  //           <button
  //             onClick={closeModal}
  //             className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
  //           >
  //             Close
  //           </button>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // };



  const CandidateModal = () => {
    if (!isModalOpen || !selectedCandidate) return null;

    return (
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={closeModal}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[95vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Compact Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-4 rounded-t-2xl">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-indigo-600 font-bold text-lg shadow-lg">
                  {selectedCandidate.first_name.charAt(0)}{selectedCandidate.last_name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">
                    {selectedCandidate.first_name} {selectedCandidate.last_name}
                  </h2>
                  <p className="text-indigo-100 text-xs">{selectedCandidate.email}</p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="text-white hover:bg-indigo-500 rounded-full p-1.5 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Compact Status Steps */}
          <div className="px-6 py-4 bg-gray-50 border-b">
            <div className="flex justify-between items-center relative max-w-3xl mx-auto">
              <div className="absolute top-3 left-0 right-0 h-0.5 bg-gray-200" style={{ zIndex: 0 }}>
                <div
                  className="h-full bg-green-500 transition-all duration-500"
                  style={{
                    width: selectedCandidate.converted === 1 ? '100%' :
                      selectedCandidate.attended === 1 ? '66%' :
                        selectedCandidate.confirmed === 1 ? '33%' : '0%'
                  }}
                />
              </div>

              <div className="flex justify-between w-full relative" style={{ zIndex: 1 }}>
                <div className="flex flex-col items-center bg-gray-50">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${selectedCandidate.confirmed === 1 ? 'bg-green-500' : 'bg-gray-200 border-2 border-gray-300'}`}>
                    {selectedCandidate.confirmed === 1 && (
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={`mt-1 text-xs font-medium ${selectedCandidate.confirmed === 1 ? 'text-green-600' : 'text-gray-500'}`}>
                    Confirmed
                  </span>
                </div>

                <div className="flex flex-col items-center bg-gray-50">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${selectedCandidate.attended === 1 ? 'bg-green-500' : 'bg-gray-200 border-2 border-gray-300'}`}>
                    {selectedCandidate.attended === 1 && (
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={`mt-1 text-xs font-medium ${selectedCandidate.attended === 1 ? 'text-green-600' : 'text-gray-500'}`}>
                    Attended
                  </span>
                </div>

                <div className="flex flex-col items-center bg-gray-50">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${selectedCandidate.converted === 1 ? 'bg-green-500' : 'bg-gray-200 border-2 border-gray-300'}`}>
                    {selectedCandidate.converted === 1 && (
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={`mt-1 text-xs font-medium ${selectedCandidate.converted === 1 ? 'text-green-600' : 'text-gray-500'}`}>
                    Converted
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Content Grid */}
          {/* Compact Content Grid */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Contact Information */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-900 border-b pb-1.5">Contact</h3>

              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] text-gray-500 uppercase">Email</p>
                  <p className="text-xs font-medium text-gray-900 truncate">{selectedCandidate.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-500 uppercase">Phone</p>
                  <p className="text-xs font-medium text-gray-900">{selectedCandidate.mobile_number}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Calendar className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-500 uppercase">Registration</p>
                  <p className="text-xs font-medium text-gray-900">{new Date(selectedCandidate.registration_date).toLocaleDateString()}</p>
                </div>
              </div>

              {selectedCandidate.availability && (
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase">Availability</p>
                    <p className="text-xs font-medium text-gray-900 capitalize">{selectedCandidate.availability}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Intent Levels */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-900 border-b pb-1.5">Intent Levels</h3>

              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-xs font-medium text-gray-700">Pre-Webinar</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${selectedCandidate.pre_intent === 'high' ? 'bg-emerald-100 text-emerald-700' :
                  selectedCandidate.pre_intent === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    selectedCandidate.pre_intent === 'low' ? 'bg-red-100 text-red-700' :
                      'bg-blue-50 text-blue-600'
                  }`}>
                  {selectedCandidate.pre_intent || 'N/A'}
                </span>
              </div>

              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-xs font-medium text-gray-700">Webinar</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${selectedCandidate.webinar_intent === 'high' ? 'bg-emerald-100 text-emerald-700' :
                  selectedCandidate.webinar_intent === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    selectedCandidate.webinar_intent === 'low' ? 'bg-red-100 text-red-700' :
                      'bg-blue-50 text-blue-600'
                  }`}>
                  {selectedCandidate.webinar_intent || 'N/A'}
                </span>
              </div>

              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-xs font-medium text-gray-700">Post-Webinar</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${selectedCandidate.post_intent === 'high' ? 'bg-emerald-100 text-emerald-700' :
                  selectedCandidate.post_intent === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    selectedCandidate.post_intent === 'low' ? 'bg-red-100 text-red-700' :
                      'bg-blue-50 text-blue-600'
                  }`}>
                  {selectedCandidate.post_intent || 'N/A'}
                </span>
              </div>
            </div>

            {/* Additional Info */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-900 border-b pb-1.5">Additional Info</h3>

              {selectedCandidate.reason && (
                <div className="bg-blue-50 p-2 rounded border border-blue-200">
                  <p className="text-[10px] text-blue-700 uppercase font-semibold mb-0.5">Reason</p>
                  <p className="text-xs text-gray-800 line-clamp-2">{selectedCandidate.reason}</p>
                </div>
              )}

              {selectedCandidate.interest && (
                <div className="bg-purple-50 p-2 rounded border border-purple-200">
                  <p className="text-[10px] text-purple-700 uppercase font-semibold mb-0.5">Interest</p>
                  <p className="text-xs text-gray-800 line-clamp-2">{selectedCandidate.interest}</p>
                </div>
              )}

              {selectedCandidate.familiarity && (
                <div className="bg-green-50 p-2 rounded border border-green-200">
                  <p className="text-[10px] text-green-700 uppercase font-semibold mb-0.5">Familiarity</p>
                  <p className="text-xs text-gray-800 capitalize">{selectedCandidate.familiarity}</p>
                </div>
              )}

              {selectedCandidate.resume_url && (
                <div className="bg-amber-50 p-2 rounded border border-amber-200">
                  <a
                    href={selectedCandidate.resume_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    View Resume
                  </a>
                </div>
              )}
            </div>

            {/* Notes - Full Width */}
            {selectedCandidate.notes && (
              <div className="lg:col-span-3">
                <h3 className="text-sm font-semibold text-gray-900 border-b pb-1.5 mb-2">Notes</h3>
                <div className="bg-amber-50 border border-amber-200 rounded p-3 max-h-20 overflow-y-auto">
                  <p className="text-xs text-gray-700 whitespace-pre-wrap">{selectedCandidate.notes}</p>
                </div>
              </div>
            )}
          </div>

          {/* Compact Footer */}
          <div className="px-6 py-3 bg-gray-50 rounded-b-2xl flex justify-between items-center border-t">
            <button
              onClick={() => {
                if (selectedCandidate.is_present === 1) {
                  window.open(`/full-profile?user_id=${selectedCandidate.user_id}`, '_blank');
                }
              }}
              disabled={selectedCandidate.is_present !== 1}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedCandidate.is_present === 1
                ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
            >
              <User className="w-3 h-3" />
              View Full Profile
            </button>

            <button
              onClick={closeModal}
              className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-xs font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className="p-6 bg-gray-50 min-h-[calc(100vh-73px)]">
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-4 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Webinars
        </button>

        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Webinar Details</h2>
            <p className="text-gray-600 mt-1">{formatDate(webinarDate)}</p>
          </div>

          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-6 py-4 rounded-xl shadow-lg">
            <div className="text-sm font-medium opacity-90">Total Candidates</div>
            <div className="text-3xl font-bold">{candidates.length || 0}</div>
          </div>
        </div>
      </div>
      <FilterBar />
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Webinar Joined Date</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">Pre Intent</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">Webinar Intent</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">Post Intent</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">Profile</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider" style={{ minWidth: '300px' }}>Notes</th>
              </tr>
            </thead> */}
            <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700">
              <tr>
                <th className="px-4 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Enrollment Date</th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">
                  <div>Intent</div>
                  <div className="flex justify-around mt-2 pt-2 border-t border-indigo-400">
                    <span className="text-[10px]">Pre</span>
                    <span className="text-[10px]">Webinar</span>
                    <span className="text-[10px]">Post</span>
                  </div>
                </th>
                {/* <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">
                  <div>Status</div>
                  <div className="flex justify-around mt-2 pt-2 border-t border-indigo-400">
                    <span className="text-[10px]">Confirmed</span>
                    <span className="text-[10px]">Attended</span>
                    <span className="text-[10px]">Converted</span>
                  </div>
                </th> */}

                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">
                  <div>Status</div>
                  <div className="flex justify-around mt-2 pt-2 border-t border-indigo-400 gap-6">
                    <span className="text-[10px]">Confirmed</span>
                    <span className="text-[10px] ml-4">Attended</span>
                    <span className="text-[10px]">Converted</span>
                  </div>
                </th>
                {/* <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">Profile</th> */}
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">
                  View Details
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider" style={{ minWidth: '300px' }}>Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {candidates.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <Calendar className="w-16 h-16 text-gray-300 mb-4" />
                      <p className="text-gray-500 text-lg font-medium">No candidates found for this webinar</p>
                      <p className="text-gray-400 text-sm mt-1">Try checking a different date</p>
                    </div>
                  </td>
                </tr>
              ) : (
                currentCandidates.map((candidate, index) => {
                  const serialNumber = indexOfFirstItem + index + 1;

                  return (

                    // <tr key={candidate.id} className="hover:bg-gray-50 transition-colors">
                    // <tr
                    //   key={candidate.id}
                    //   onClick={() => handleRowClick(candidate)}
                    //   className="hover:bg-indigo-50 transition-colors cursor-pointer"
                    // >
                    <tr
                      key={candidate.id}
                      className="hover:bg-indigo-50 transition-colors"
                    >
                      <td className="px-4 py-4 text-center font-semibold text-gray-700">
                        {candidate.id}
                      </td>

                      {/* Status Column with Sliding Checkboxes */}
                      <td className="px-6 py-4">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md">
                            {candidate.first_name.charAt(0)}{candidate.last_name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {candidate.first_name} {candidate.last_name}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                              <Mail className="w-3 h-3" />
                              {candidate.email}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                              <Phone className="w-3 h-3" />
                              {candidate.mobile_number}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-gray-700">
                          <Calendar className="w-10 h-10 text-indigo-600" />
                          <span className="text-sm">{formatDate(candidate.registration_date)}</span>
                        </div>
                      </td>
                      {/* <td className="px-6 py-4 text-center">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                        candidate.pre_intent === 'high' 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : candidate.pre_intent === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {candidate.pre_intent || 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                        candidate.webinar_intent === 'high' 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : candidate.webinar_intent === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {candidate.webinar_intent || 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                        candidate.post_intent === 'high' 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : candidate.post_intent === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {candidate.post_intent || 'N/A'}
                      </span>
                    </td> */}
                      {/* <td className="px-6 py-4 text-center">
                      {renderIntentCell(candidate, 'pre_intent')}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {renderIntentCell(candidate, 'webinar_intent')}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {renderIntentCell(candidate, 'post_intent')}
                    </td> */}

                      {/* <td className="px-6 py-4 text-center">

                      <button
                        disabled={candidate.is_present !== 1}
                        onClick={() => {
                          if (candidate.is_present === 1) {
                            window.open(
                              `/users/profile/${candidate.user_id}`,
                              '_blank'
                            );
                          }
                        }}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
    ${candidate.is_present === 1
                            ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                      >
                        <User className="w-4 h-4" />
                        {candidate.is_present === 1 ? 'View' : 'View'}
                      </button>

                    </td> */}



                      {/* Combined Intent Column */}
                      <td className="px-6 py-4">
                        <div className="flex justify-around items-center gap-2">
                          {/* Pre Intent */}
                          <div className="flex-1 text-center">
                            {renderIntentCell(candidate, 'pre_intent')}
                          </div>

                          {/* Webinar Intent */}
                          <div className="flex-1 text-center">
                            {renderIntentCell(candidate, 'webinar_intent')}
                          </div>

                          {/* Post Intent */}
                          <div className="flex-1 text-center">
                            {renderIntentCell(candidate, 'post_intent')}
                          </div>
                        </div>
                      </td>

                      {/* Status Column with Sliding Checkboxes */}
                      <td className="px-6 py-4">
                        <div className="flex justify-around items-center gap-4">
                          {/* Confirmed */}
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={candidate.confirmed === 1}
                              onChange={() => handleStatusToggle(candidate.id, 'confirmed', candidate.confirmed === 1)}
                              disabled={updatingStatus?.candidateId === candidate.id && updatingStatus?.statusType === 'confirmed'}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>

                          {/* Attended */}
                          {/* <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={candidate.attended === 1}
                            onChange={() => handleStatusToggle(candidate.id, 'attended', candidate.attended === 1)}
                            disabled={updatingStatus?.candidateId === candidate.id && updatingStatus?.statusType === 'attended'}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                        </label> */}
                          {/* <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={candidate.attended === 1}
                            onChange={() =>
                              handleStatusToggle(candidate.id, 'attended', candidate.attended === 1)
                            }
                            disabled={
                              candidate.confirmed !== 1 || // 🔒 disable until confirmed
                              (updatingStatus?.candidateId === candidate.id &&
                                updatingStatus?.statusType === 'attended')
                            }
                            className="sr-only peer"
                          />

                          <div
                            className={`w-11 h-6 rounded-full transition-all
      ${candidate.confirmed !== 1
                                ? 'bg-gray-300 cursor-not-allowed'
                                : 'bg-gray-200 peer-checked:bg-emerald-600'}
      peer-focus:ring-4 peer-focus:ring-emerald-300
      after:content-[''] after:absolute after:top-[2px] after:left-[2px]
      after:bg-white after:border after:border-gray-300 after:rounded-full
      after:h-5 after:w-5 after:transition-all
      peer-checked:after:translate-x-full
    `}
                          />
                        </label> */}
                          <div
                            onClick={() => {
                              if (candidate.confirmed !== 1) {
                                handleDisabledClick('Please confirm the candidate first');
                              }
                            }}
                          >
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={candidate.attended === 1}
                                onChange={() =>
                                  handleStatusToggle(candidate.id, 'attended', candidate.attended === 1)
                                }
                                disabled={
                                  candidate.confirmed !== 1 ||
                                  (updatingStatus?.candidateId === candidate.id &&
                                    updatingStatus?.statusType === 'attended')
                                }
                                className="sr-only peer"
                              />
                              <div
                                className={`w-11 h-6 rounded-full transition-all
        ${candidate.confirmed !== 1
                                    ? 'bg-gray-300 cursor-not-allowed'
                                    : 'bg-gray-200 peer-checked:bg-emerald-600'}
        after:content-[''] after:absolute after:top-[2px] after:left-[2px]
        after:bg-white after:border after:rounded-full
        after:h-5 after:w-5 after:transition-all
        peer-checked:after:translate-x-full
      `}
                              />
                            </label>
                          </div>




                          {/* Converted */}
                          {/* <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={candidate.converted === 1}
                            onChange={() => handleStatusToggle(candidate.id, 'converted', candidate.converted === 1)}
                            disabled={updatingStatus?.candidateId === candidate.id && updatingStatus?.statusType === 'converted'}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                        </label> */}
                          {/* <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={candidate.converted === 1}
                            onChange={() =>
                              handleStatusToggle(candidate.id, 'converted', candidate.converted === 1)
                            }
                            disabled={
                              candidate.attended !== 1 || // 🔒 disable until attended
                              (updatingStatus?.candidateId === candidate.id &&
                                updatingStatus?.statusType === 'converted')
                            }
                            className="sr-only peer"
                          />

                          <div
                            className={`w-11 h-6 rounded-full transition-all
      ${candidate.attended !== 1
                                ? 'bg-gray-300 cursor-not-allowed'
                                : 'bg-gray-200 peer-checked:bg-purple-600'}
      peer-focus:ring-4 peer-focus:ring-purple-300
      after:content-[''] after:absolute after:top-[2px] after:left-[2px]
      after:bg-white after:border after:border-gray-300 after:rounded-full
      after:h-5 after:w-5 after:transition-all
      peer-checked:after:translate-x-full
    `}
                          />
                        </label> */}
                          <div
                            onClick={() => {
                              if (candidate.attended !== 1) {
                                handleDisabledClick('Please mark candidate as attended first');
                              }
                            }}
                          >
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={candidate.converted === 1}
                                onChange={() =>
                                  handleStatusToggle(candidate.id, 'converted', candidate.converted === 1)
                                }
                                disabled={
                                  candidate.attended !== 1 ||
                                  (updatingStatus?.candidateId === candidate.id &&
                                    updatingStatus?.statusType === 'converted')
                                }
                                className="sr-only peer"
                              />
                              <div
                                className={`w-11 h-6 rounded-full transition-all
        ${candidate.attended !== 1
                                    ? 'bg-gray-300 cursor-not-allowed'
                                    : 'bg-gray-200 peer-checked:bg-purple-600'}
        after:content-[''] after:absolute after:top-[2px] after:left-[2px]
        after:bg-white after:border after:rounded-full
        after:h-5 after:w-5 after:transition-all
        peer-checked:after:translate-x-full
      `}
                              />
                            </label>
                          </div>


                        </div>
                      </td>

                      {/* Profile Column */}
                      {/* <td className="px-6 py-4 text-center">
                      <button
                        disabled={candidate.is_present !== 1}
                        onClick={() => {
                          if (candidate.is_present === 1) {
                            window.open(
                              `/users/profile/${candidate.user_id}`,
                              '_blank'
                            );
                          }
                        }}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
      ${candidate.is_present === 1
                            ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                      >
                        <User className="w-4 h-4" />
                        View
                      </button>
                    </td> */}
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation(); // ⛔ Prevent row click
                            handleRowClick(candidate); // ✅ ALWAYS open popup
                          }}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium
      bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
                        >
                          <User className="w-4 h-4" />
                          View
                        </button>
                      </td>


                      <td className="px-6 py-4">
                        {editingNoteId === candidate.id ? (
                          <div className="space-y-2">
                            <textarea
                              value={noteText}
                              onChange={(e) => setNoteText(e.target.value)}
                              placeholder="Enter notes about this candidate...&#10;• Point 1&#10;• Point 2&#10;• Point 3"
                              className="w-full px-3 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm resize-none bg-indigo-50/50"
                              rows="4"
                              style={{ whiteSpace: 'pre-wrap' }}
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleSaveNote(candidate.id)}
                                disabled={savingNote}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <Save className="w-3.5 h-3.5" />
                                {savingNote ? 'Saving...' : 'Save'}
                              </button>
                              <button
                                onClick={handleCancelEdit}
                                disabled={savingNote}
                                className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div
                            onClick={() => handleEditNote(candidate.id, candidate.notes)}
                            className="group cursor-pointer"
                          >
                            {candidate.notes ? (
                              <div className="bg-gray-50 rounded-lg p-3 border border-gray-200 hover:border-indigo-300 transition-all">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="text-sm text-gray-700 whitespace-pre-wrap flex-1 min-h-[60px]">
                                    {candidate.notes}
                                  </div>
                                  <Edit3 className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 transition-colors flex-shrink-0 mt-0.5" />
                                </div>
                              </div>
                            ) : (
                              <div className="bg-gray-50 rounded-lg p-3 border-2 border-dashed border-gray-300 hover:border-indigo-400 transition-all min-h-[60px] flex items-center justify-center">
                                <div className="text-center">
                                  <Edit3 className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors mx-auto mb-1" />
                                  <span className="text-xs text-gray-500 group-hover:text-indigo-600">Click to add notes</span>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>






          {/* Pagination Controls */}
          {candidates.length > itemsPerPage && (
            <div className="bg-white px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                {/* Page Info */}
                <div className="text-sm text-gray-700">
                  Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{' '}
                  <span className="font-medium">
                    {Math.min(indexOfLastItem, candidates.length)}
                  </span>{' '}
                  of <span className="font-medium">{filteredCandidates.length}</span> candidates
                </div>

                {/* Page Numbers */}
                <div className="flex items-center gap-2">
                  {/* Previous Button */}
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${currentPage === 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-300'
                      }`}
                  >
                    Previous
                  </button>

                  {/* Page Numbers */}
                  <div className="flex gap-1">
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNumber = index + 1;

                      // Show first page, last page, current page, and pages around current
                      if (
                        pageNumber === 1 ||
                        pageNumber === totalPages ||
                        (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                      ) {
                        return (
                          <button
                            key={pageNumber}
                            onClick={() => handlePageChange(pageNumber)}
                            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${currentPage === pageNumber
                              ? 'bg-indigo-600 text-white'
                              : 'bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-300'
                              }`}
                          >
                            {pageNumber}
                          </button>
                        );
                      } else if (
                        pageNumber === currentPage - 2 ||
                        pageNumber === currentPage + 2
                      ) {
                        return (
                          <span key={pageNumber} className="px-2 py-2 text-gray-400">
                            ...
                          </span>
                        );
                      }
                      return null;
                    })}
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${currentPage === totalPages
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-300'
                      }`}
                  >
                    Next
                  </button>
                </div>

                {/* Items per page selector (optional) */}
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-700">Per page:</label>
                  <select
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                    className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  >
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                </div>
              </div>
            </div>
          )}




        </div>
      </div>

      {/* Candidate Detail Modal */}
      <CandidateModal />
    </div>
  );
};

export default WebinarDetail;