import React, { useState, useEffect, useRef } from 'react';

import { ArrowLeft, User, Calendar, Mail, ArrowUpDown, CheckCircle, Phone, Save, Edit3, Search, Eye, Filter, TrendingDown, TrendingUp, Info } from 'lucide-react';


const FilterDropdown = ({ value, options, onChange, colorMap }) => {
  const dropdownRef = useRef(null);
  const [open, setOpen] = useState(false);



  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


  return (
    <div
      ref={dropdownRef}
      className="relative text-[11px] w-[110px]"
    >


      {/* Selected */}
      <button
        onClick={() => setOpen(!open)}
        className={`w-full px-3 py-1.5 rounded-md font-semibold border 
  flex justify-between items-center shadow-sm
  transition-all hover:shadow-md
  ${colorMap[value]}`}
      >

        {options.find(o => o.value === value)?.label || 'All'}
        <span className="ml-1">▾</span>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-50 mt-2 w-full bg-white/95 backdrop-blur
border border-slate-200 rounded-md shadow-xl py-1">

          {options.map(opt => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`px-3 py-1.5 cursor-pointer font-semibold text-[11px]
transition-colors rounded
hover:bg-slate-100
${opt.value === value ? 'bg-slate-100' : ''}
${colorMap[opt.value]}`}

            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


import { History, ArrowRight } from 'lucide-react';



// ================= STATUS LABEL + COLOR HELPERS =================
const getStatusLabel = (type, value) => {
  if (type === 'confirmed')
    return value === 1 ? 'Confirmed' : 'Not Confirmed';
  if (type === 'attended')
    return value === 1 ? 'Attended' : 'Not Attended';
  if (type === 'converted')
    return value === 1 ? 'Converted' : 'Not Converted';
  return 'N/A';
};

const getStatusClass = (value) =>
  value === 1
    ? 'bg-emerald-100 text-emerald-700'
    : 'bg-rose-100 text-rose-700';

// ================= INTENT LABEL + COLOR HELPERS =================
const getIntentClass = (value) => {
  if (value === 'high') return 'bg-emerald-100 text-emerald-700';
  if (value === 'medium') return 'bg-amber-100 text-amber-700';
  if (value === 'low') return 'bg-rose-100 text-rose-700';
  return 'bg-slate-100 text-slate-600'; // N/A
};



// QnA Modal
const QnAModal = ({ open, onClose, data }) => {
  if (!open || !data) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-lg font-bold text-slate-900">Q&A Details</h3>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Certification Interest</p>
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
              <p className="text-sm text-slate-800">{data.certification_interest || 'Not specified'}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Questions</p>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 max-h-48 overflow-y-auto">
              <p className="text-sm text-slate-800 whitespace-pre-wrap">{data.questions || 'No questions asked'}</p>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200">
          <button
            onClick={onClose}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// Feedback Modal
const FeedbackModal = ({ open, onClose, data }) => {
  if (!open || !data) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              <h3 className="text-lg font-bold text-slate-900">Webinar Feedback</h3>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4 max-h-[500px] overflow-y-auto">
          {/* Rating */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Rating</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-6 h-6 ${star <= data.rating ? 'text-yellow-400 fill-current' : 'text-slate-300'}`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-2 text-sm font-semibold text-slate-700">{data.rating}/5</span>
            </div>
          </div>

          {/* Would Recommend */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Would Recommend</p>
            <span className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${data.would_recommend === 'Yes' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
              }`}>
              {data.would_recommend || 'Not specified'}
            </span>
          </div>

          {/* Certification Interest */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Certification Interest</p>
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
              <p className="text-sm text-slate-800">{data.certification_interest || 'Not specified'}</p>
            </div>
          </div>

          {/* What They Learned */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">What They Learned</p>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
              <p className="text-sm text-slate-800 whitespace-pre-wrap">{data.learned || 'No response'}</p>
            </div>
          </div>

          {/* Suggestions */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Suggestions</p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-sm text-slate-800 whitespace-pre-wrap">{data.suggestions || 'No suggestions'}</p>
            </div>
          </div>

          {/* Submitted At */}
          {data.created_at && (
            <div className="text-xs text-slate-500 text-center pt-2 border-t">
              Submitted on {new Date(data.created_at).toLocaleString()}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-200">
          <button
            onClick={onClose}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const NotesHistoryModal = ({ open, onClose, logs, currentUserId }) => {
  const [expandedNote, setExpandedNote] = useState(null);

  if (!open) return null;

  // Color palette for different counsellors
  const colorPalette = [
    { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', hover: 'hover:bg-blue-100' },
    { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', hover: 'hover:bg-purple-100' },
    { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', hover: 'hover:bg-emerald-100' },
    { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', hover: 'hover:bg-amber-100' },
    { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', hover: 'hover:bg-rose-100' },
    { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200', hover: 'hover:bg-indigo-100' },
  ];

  // Assign colors to counsellors
  const counsellorColors = {};
  let colorIndex = 0;
  logs.forEach(log => {
    if (!counsellorColors[log.user_id]) {
      counsellorColors[log.user_id] = colorPalette[colorIndex % colorPalette.length];
      colorIndex++;
    }
  });

  const truncateText = (text, maxLength = 50) => {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">Notes History</h3>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 max-h-[500px] overflow-y-auto space-y-3">
          {logs.map((log, i) => {
            const colors = counsellorColors[log.user_id];
            const isCurrentUser = log.user_id === currentUserId;
            const displayName = isCurrentUser ? '(You)' : log.name;
            const isExpanded = expandedNote === i;

            return (
              <div
                key={i}
                className={`${colors.bg} ${colors.border} border rounded-lg p-4 transition-all duration-300 ${colors.hover}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full ${colors.bg} ${colors.text} border-2 ${colors.border} 
                      flex items-center justify-center font-bold text-sm`}>
                      {isCurrentUser ? 'Y' : log.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className={`font-semibold ${colors.text} text-sm`}>
                        {displayName}
                      </span>
                      <p className="text-xs text-slate-500">
                        {new Date(log.time).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  {log.old && (
                    <div className="relative">
                      <p className="text-xs font-semibold text-slate-500 mb-1">Previous Note:</p>
                      <div className="bg-white/70 rounded p-2 border border-slate-200">
                        <p className="text-xs text-slate-600 line-through">
                          {isExpanded ? log.old : truncateText(log.old)}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="relative">
                    <p className="text-xs font-semibold text-slate-700 mb-1">
                      {log.old ? 'Updated Note:' : 'New Note:'}
                    </p>
                    <div className={`${colors.bg} rounded p-2 border ${colors.border}`}>
                      <p className={`text-xs ${colors.text} font-medium`}>
                        {isExpanded ? log.new : truncateText(log.new)}
                      </p>
                    </div>
                  </div>

                  {(log.new?.length > 50 || log.old?.length > 50) && (
                    <button
                      onClick={() => setExpandedNote(isExpanded ? null : i)}
                      className={`text-xs ${colors.text} font-semibold hover:underline mt-1`}
                    >
                      {isExpanded ? 'Show less' : 'Read more'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {logs.length === 0 && (
            <div className="text-center py-8 text-slate-500">
              <Info className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No notes history available</p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-200">
          <button
            onClick={onClose}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const NoteTooltip = ({ note, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="absolute z-50 bottom-full mb-2 left-1/2 transform -translate-x-1/2 
      bg-slate-900 text-white text-xs rounded-lg p-3 shadow-2xl w-64 
      animate-fadeIn pointer-events-none">
      <div className="max-h-32 overflow-y-auto whitespace-pre-wrap">
        {note}
      </div>
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
        <div className="border-8 border-transparent border-t-slate-900"></div>
      </div>
    </div>
  );
};

const LogsModal = ({ open, onClose, title, logs, currentUserId }) => {
  if (!open) return null;

  // Detect log type from title
  const isStatus =
    title.toLowerCase().includes('confirmed') ||
    title.toLowerCase().includes('attended') ||
    title.toLowerCase().includes('converted');

  const statusType = title.toLowerCase().includes('confirmed')
    ? 'confirmed'
    : title.toLowerCase().includes('attended')
      ? 'attended'
      : title.toLowerCase().includes('converted')
        ? 'converted'
        : null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white w-[480px] rounded-2xl shadow-2xl p-6">

        <div className="flex items-center gap-2 mb-4">
          <History className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        </div>

        <div className="space-y-3 max-h-[320px] overflow-y-auto">
          {logs.map((l, i) => {
            console.log('l: ', l);
            const isCurrentUser = l.user_id === currentUserId;
            const displayName = isCurrentUser ? '(You)' : l.name;

            return (
              <div
                key={i}
                className="border border-slate-200 rounded-lg p-3 bg-slate-50"
              >
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-800">{displayName}</span>
                  <span className="text-slate-500 text-xs">
                    {new Date(l.time).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-2 text-sm">
                  {/* OLD VALUE */}
                  <span
                    className={`px-2 py-0.5 rounded font-semibold ${isStatus
                      ? getStatusClass(l.old)
                      : getIntentClass(l.old)
                      }`}
                  >
                    {isStatus
                      ? getStatusLabel(statusType, l.old)
                      : l.old ?? 'N/A'}
                  </span>

                  <ArrowRight className="w-4 h-4 text-slate-400" />

                  {/* NEW VALUE */}
                  <span
                    className={`px-2 py-0.5 rounded font-semibold ${isStatus
                      ? getStatusClass(l.new)
                      : getIntentClass(l.new)
                      }`}
                  >
                    {isStatus
                      ? getStatusLabel(statusType, l.new)
                      : l.new ?? 'N/A'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};


const WebinarDetail = ({ webinarDate, onBack, userRole, userId }) => {


  // const [candidates, setCandidates] = useState([]);
  // Raw data (from API)
  const [allCandidates, setAllCandidates] = useState([]);
  const [dateSort, setDateSort] = useState('newest');
  const [qnaModal, setQnaModal] = useState({
    open: false,
    data: null
  });

  const [feedbackModal, setFeedbackModal] = useState({
    open: false,
    data: null
  });
  const [notesModal, setNotesModal] = useState({
    open: false,
    logs: []
  });
  const [activeFilterType, setActiveFilterType] = useState(null);


  // Displayed data (after filters)
  const [candidates, setCandidates] = useState([]);

  const [logsModal, setLogsModal] = useState({
    open: false,
    title: '',
    logs: []
  });


  // Filters
  const [filterLoading, setFilterLoading] = useState(false);

  const [intentSort, setIntentSort] = useState({
    pre: '',
    webinar: '',
    post: ''
  });

  const [sortOption, setSortOption] = useState("");


  const [statusFilters, setStatusFilters] = useState({
    confirmed: '',
    attended: '',
    converted: ''
  });

  const [loading, setLoading] = useState(true);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [noteText, setNoteText] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');



  const isAdmin = userRole === 'admin';

  const dedupeById = (list) => {
    const map = new Map();
    list.forEach(item => {
      if (!map.has(item.id)) {
        map.set(item.id, item);
      }
    });
    return Array.from(map.values());
  };



  const fetchCandidates = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://campus.internshipstudio.com/api/webinars/details.php?webinar_date=${webinarDate}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('tpo_token')}`,
          },
        }
      );

      const data = await response.json();


      if (data.success) {
        const uniqueCandidates = dedupeById(data.data);
        setAllCandidates(uniqueCandidates);
        setCandidates(uniqueCandidates);
      }

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
    if (webinarDate) {
      fetchCandidates();
    }
  }, [webinarDate]);

  // useEffect(() => {
  //   let filtered = [...allCandidates];

  //   /* ---------------- STATUS FILTERS ---------------- */
  //   Object.entries(statusFilters).forEach(([key, value]) => {
  //     if (value === 'yes') filtered = filtered.filter(c => c[key] === 1);
  //     if (value === 'no') filtered = filtered.filter(c => c[key] === 0);
  //   });

  //   /* ---------------- INTENT SORT ---------------- */
  //   // Find which intent column is active (pre / webinar / post)
  //   const activeIntent = Object.entries(intentSort).find(([, v]) => v);

  //   if (activeIntent) {
  //     const [intentKey, order] = activeIntent;

  //     // Priority mapping
  //     const priorityMap =
  //       order === 'high'
  //         ? { high: 3, medium: 2, low: 1 }
  //         : { low: 1, medium: 2, high: 3 };

  //     filtered.sort((a, b) => {
  //       const aVal = priorityMap[a[`${intentKey}_intent`]] ?? -1;
  //       const bVal = priorityMap[b[`${intentKey}_intent`]] ?? -1;

  //       // Push N/A / null to bottom
  //       if (aVal === -1 && bVal === -1) return 0;
  //       if (aVal === -1) return 1;
  //       if (bVal === -1) return -1;

  //       return order === 'high' ? bVal - aVal : aVal - bVal;
  //     });
  //   }

  //   /* ---------------- UPDATE STATE ---------------- */
  //   setCandidates(filtered);
  //   setCurrentPage(1);
  // }, [intentSort, statusFilters, allCandidates]);

  useEffect(() => {
    let filtered = [...allCandidates];

    /* ---------------- STATUS FILTERS ---------------- */
    Object.entries(statusFilters).forEach(([key, value]) => {
      if (value === 'yes') filtered = filtered.filter(c => c[key] === 1);
      if (value === 'no') filtered = filtered.filter(c => c[key] === 0);
    });

    /* ---------------- INTENT SORT (Priority Sort) ---------------- */
    const activeIntent = Object.entries(intentSort).find(([, v]) => v);

    if (activeIntent) {
      const [intentKey, order] = activeIntent;

      const priorityMap =
        order === 'high'
          ? { high: 3, medium: 2, low: 1 }
          : { low: 1, medium: 2, high: 3 };

      filtered.sort((a, b) => {
        const aVal = priorityMap[a[`${intentKey}_intent`]] ?? -1;
        const bVal = priorityMap[b[`${intentKey}_intent`]] ?? -1;

        // Push N/A / null to bottom
        if (aVal === -1 && bVal === -1) return 0;
        if (aVal === -1) return 1;
        if (bVal === -1) return -1;

        return order === 'high' ? bVal - aVal : aVal - bVal;
      });
    }

    /* ---------------- FINAL SORT (Single Dropdown) ---------------- */
    if (sortOption) {
      filtered.sort((a, b) => {
        let aVal, bVal;

        switch (sortOption) {
          case "date_asc":
            aVal = new Date(a.registration_date);
            bVal = new Date(b.registration_date);
            return aVal - bVal;

          case "date_desc":
            aVal = new Date(a.registration_date);
            bVal = new Date(b.registration_date);
            return bVal - aVal;

          case "name_asc":
            aVal = `${a.first_name} ${a.last_name}`.toLowerCase();
            bVal = `${b.first_name} ${b.last_name}`.toLowerCase();
            return aVal.localeCompare(bVal);

          case "name_desc":
            aVal = `${a.first_name} ${a.last_name}`.toLowerCase();
            bVal = `${b.first_name} ${b.last_name}`.toLowerCase();
            return bVal.localeCompare(aVal);

          default:
            return 0;
        }
      });
    }

    /* ---------------- UPDATE STATE ---------------- */
    setCandidates(filtered);
    // setCurrentPage(1);

  }, [intentSort, statusFilters, sortOption, allCandidates]);


  const filteredCandidates = dedupeById(candidates).filter(candidate => {

    if (!searchTerm) return true;

    const search = searchTerm.toLowerCase();
    return (
      candidate.first_name?.toLowerCase().includes(search) ||
      candidate.last_name?.toLowerCase().includes(search) ||
      candidate.email?.toLowerCase().includes(search) ||
      candidate.mobile_number?.includes(search)
    );
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCandidates = filteredCandidates.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);

  const handleStatusToggle = async (candidateId, statusType, currentValue) => {
    const candidate = candidates.find(c => c.id === candidateId);

    if (statusType === 'confirmed' && currentValue === true && candidate.attended === 1) {
      showToast('Please uncheck Attended first', 'error');
      return;
    }

    if (statusType === 'attended' && currentValue === false && candidate.confirmed !== 1) {
      showToast('First, select Confirmed', 'error');   // 🔴 NEW
      return;
    }

    if (statusType === 'converted' && currentValue === false && candidate.attended !== 1) {
      showToast('First, select Attended', 'error');    // 🔴 NEW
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

        const newLog = {
          user_id: userId,
          name: 'You',
          old: currentValue ? 1 : 0,
          new: currentValue ? 0 : 1,
          time: new Date().toISOString()
        };

        // Update status locally
        setAllCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? { ...c, [statusType]: currentValue ? 0 : 1 }
              : c
          )
        );

        setCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? { ...c, [statusType]: currentValue ? 0 : 1 }
              : c
          )
        );

        // Push logs in allCandidates
        setAllCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? {
                ...c,
                status_updaters: {
                  ...c.status_updaters,
                  [statusType]: [
                    newLog,
                    ...(c.status_updaters?.[statusType] || [])
                  ]
                }
              }
              : c
          )
        );

        // Push logs in candidates
        setCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? {
                ...c,
                status_updaters: {
                  ...c.status_updaters,
                  [statusType]: [
                    newLog,
                    ...(c.status_updaters?.[statusType] || [])
                  ]
                }
              }
              : c
          )
        );

        showToast(
          `Status ${currentValue ? 'unmarked as' : 'marked as'} ${labels[statusType]}`,
          'success'
        );
      }
      else {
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
          intent_value: value,
        }),
      });

      const data = await response.json();

      // if (data.success) {
      //   setCandidates(prev =>
      //     prev.map(c =>
      //       c.id === candidateId ? { ...c, [intentType]: value } : c
      //     )
      //   );
      //   showToast('Intent updated successfully');
      // }


      if (data.success) {

        const newLog = {
          user_id: userId,
          name: 'You',
          old: candidates.find(c => c.id === candidateId)?.[intentType] || 'N/A',
          new: value,
          time: new Date().toISOString()
        };

        // Update intent value
        setAllCandidates(prev =>
          prev.map(c =>
            c.id === candidateId ? { ...c, [intentType]: value } : c
          )
        );

        setCandidates(prev =>
          prev.map(c =>
            c.id === candidateId ? { ...c, [intentType]: value } : c
          )
        );

        // Push logs
        setAllCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? {
                ...c,
                intent_logs: {
                  ...c.intent_logs,
                  [intentType]: [
                    newLog,
                    ...(c.intent_logs?.[intentType] || [])
                  ]
                }
              }
              : c
          )
        );

        setCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? {
                ...c,
                intent_logs: {
                  ...c.intent_logs,
                  [intentType]: [
                    newLog,
                    ...(c.intent_logs?.[intentType] || [])
                  ]
                }
              }
              : c
          )
        );

        showToast('Intent updated successfully');
      }


    } catch (error) {
      console.error('Error updating intent:', error);
    }
  };


  const renderIntentCell = (candidate, intentType) => {
    const currentValue = candidate[intentType] || 'N/A';
    const hasLogs = isAdmin && candidate.intent_logs?.[intentType]?.length > 0;

    return (
      <div className="flex flex-col items-center justify-start min-h-[58px]">
        {/* Dropdown */}
        <div
          className={`inline-flex rounded-md border transition-all duration-200 hover:shadow-md
        ${currentValue === 'high'
              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
              : currentValue === 'medium'
                ? 'bg-amber-50 text-amber-700 border-amber-300'
                : currentValue === 'low'
                  ? 'bg-rose-50 text-rose-700 border-rose-300'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
            }`}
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

        {/* Logs placeholder (ALWAYS TAKES SPACE) */}
        <div className="h-[16px] flex items-center justify-center mt-1">
          {/* {hasLogs && (
            
            <button
              onClick={() =>
                setLogsModal({
                  open: true,
                  title: 'Confirmed Logs',
                  logs: candidate.status_updaters.confirmed,
                  currentUserId: candidate.current_user_id // Add this
                })
              }
              className="text-[11px] text-emerald-600 hover:text-emerald-800 font-medium"
            >
              View Logs
            </button>
          )} */}
          {hasLogs && (
            <button
              onClick={() =>
                setLogsModal({
                  open: true,
                  title: `${intentType === 'pre_intent' ? 'Pre-Webinar' : intentType === 'webinar_intent' ? 'Webinar' : 'Post-Webinar'} Intent Logs`,
                  logs: candidate.intent_logs[intentType],
                  currentUserId: userId
                })
              }
              className="text-[11px] text-emerald-600 hover:text-emerald-800 font-medium"
            >
              View Logs
            </button>
          )}
        </div>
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

      // if (data.success) {
      //   setCandidates(prevCandidates =>
      //     prevCandidates.map(candidate =>
      //       candidate.id === candidateId
      //         ? { ...candidate, notes: noteText }
      //         : candidate
      //     )
      //   );
      //   setEditingNoteId(null);
      //   setNoteText('');
      //   showToast('Note saved successfully');
      // }

      if (data.success) {

        // 1️⃣ Update allCandidates
        setAllCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? { ...c, notes: noteText }
              : c
          )
        );

        // 2️⃣ Update candidates
        setCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? { ...c, notes: noteText }
              : c
          )
        );


        setAllCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? {
                ...c,
                notes_logs: [newLog, ...(c.notes_logs || [])]
              }
              : c
          )
        );


        // 3️⃣ Push notes history log instantly
        const newLog = {
          user_id: userId,
          name: 'You',
          old: candidates.find(c => c.id === candidateId)?.notes || '',
          new: noteText,
          time: new Date().toISOString()
        };

        setCandidates(prev =>
          prev.map(c =>
            c.id === candidateId
              ? {
                ...c,
                notes_logs: [newLog, ...(c.notes_logs || [])]
              }
              : c
          )
        );

        setEditingNoteId(null);
        setNoteText('');
        showToast('Note saved successfully');
      }

    } catch (error) {
      console.error('Error updating note:', error);
      showToast('Failed to save note', 'error');
    } finally {
      setSavingNote(false);
    }
  };

  const renderCounsellorNotes = (candidate) => {
    if (!isAdmin || !candidate.counsellor_notes || candidate.counsellor_notes.length === 0) {
      return null;
    }

    // Color palette for counsellors
    const colorPalette = [
      { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-300' },
      { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-300' },
      { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-300' },
      { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-300' },
      { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-300' },
      { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-300' },
    ];

    // Assign colors to counsellors
    const counsellorColors = {};
    let colorIndex = 0;
    candidate.counsellor_notes.forEach(note => {
      if (!counsellorColors[note.user_id]) {
        counsellorColors[note.user_id] = colorPalette[colorIndex % colorPalette.length];
        colorIndex++;
      }
    });

    return (
      <div className="space-y-1.5 mb-2">
        {candidate.counsellor_notes.map((note, idx) => {
          const [hoveredNote, setHoveredNote] = useState(null);
          const colors = counsellorColors[note.user_id];
          const isCurrentUser = note.user_id === userId;
          const displayName = isCurrentUser ? '(You)' : note.name;
          const truncatedNote = note.note.length > 40
            ? note.note.substring(0, 40) + '...'
            : note.note;
          const needsTruncation = note.note.length > 40;

          return (
            <div
              key={idx}
              className={`${colors.bg} ${colors.border} border rounded-md p-2 text-xs relative`}
            >
              <div className="flex items-start gap-1.5">
                <span className={`font-semibold ${colors.text} flex-shrink-0`}>
                  {displayName}:
                </span>
                <div className="flex-1 min-w-0">
                  <span className="text-slate-700">
                    {truncatedNote}
                  </span>
                  {needsTruncation && (
                    <button
                      onMouseEnter={() => setHoveredNote(idx)}
                      onMouseLeave={() => setHoveredNote(null)}
                      className={`ml-1 ${colors.text} font-semibold hover:underline relative`}
                    >
                      read more
                      <NoteTooltip
                        note={note.note}
                        isVisible={hoveredNote === idx}
                      />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };


  const CounsellorNotesDisplay = ({ notes, currentUserId }) => {
    const [hoveredNote, setHoveredNote] = useState(null);
    const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

    const handleMouseEnter = (idx, event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      setTooltipPosition({
        x: rect.left + rect.width / 2,
        y: rect.top - 10
      });
      setHoveredNote(idx);
    };

    // Color palette for counsellors
    const colorPalette = [
      { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-300' },
      { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-300' },
      { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-300' },
      { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-300' },
      { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-300' },
      { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-300' },
    ];

    // Assign colors to counsellors
    const counsellorColors = {};
    let colorIndex = 0;
    notes.forEach(note => {
      if (!counsellorColors[note.user_id]) {
        counsellorColors[note.user_id] = colorPalette[colorIndex % colorPalette.length];
        colorIndex++;
      }
    });

    return (
      <>
        <div className="space-y-1.5 mb-2">
          {notes.map((note, idx) => {
            const colors = counsellorColors[note.user_id];
            const isCurrentUser = note.user_id === currentUserId;
            const displayName = isCurrentUser ? '(You)' : note.name;
            const truncatedNote = note.note.length > 40
              ? note.note.substring(0, 40) + '...'
              : note.note;
            const needsTruncation = note.note.length > 40;

            return (
              <div
                key={idx}
                className={`${colors.bg} ${colors.border} border rounded-md p-2 text-xs`}
              >
                <div className="flex items-start gap-1.5">
                  <span className={`font-semibold ${colors.text} flex-shrink-0`}>
                    {displayName}:
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className="text-slate-700">
                      {truncatedNote}
                    </span>
                    {needsTruncation && (
                      <button
                        onMouseEnter={(e) => handleMouseEnter(idx, e)}
                        onMouseLeave={() => setHoveredNote(null)}
                        className={`ml-1 ${colors.text} font-semibold hover:underline`}
                      >
                        read more
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Tooltip Portal */}
        {hoveredNote !== null && (
          <div
            className="fixed z-[9999] pointer-events-none"
            style={{
              left: `${tooltipPosition.x}px`,
              top: `${tooltipPosition.y}px`,
              transform: 'translate(-50%, -100%)'
            }}
          >
            <div className="bg-slate-900 text-white text-xs rounded-lg p-4 shadow-2xl max-w-md animate-fadeIn">
              <div className="max-h-64 overflow-y-auto whitespace-pre-wrap">
                {notes[hoveredNote].note}
              </div>
              {/* Arrow */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full">
                <div className="border-[6px] border-transparent border-t-slate-900"></div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  };
  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'
      } text-white font-medium max-w-md`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-slate-600 font-medium">Loading candidates...</p>
        </div>
      </div>
    );
  }


  const intentColors = {
    '': 'bg-blue-50 text-blue-700 border-blue-300',
    high: 'bg-emerald-50 text-emerald-700 border-emerald-400',
    low: 'bg-amber-50 text-amber-800 border-amber-400'
  };

  const statusColors = {
    '': 'bg-blue-50 text-blue-700 border-blue-300',
    yes: 'bg-emerald-50 text-emerald-700 border-emerald-400',
    no: 'bg-rose-50 text-rose-700 border-rose-400'
  };




  const CandidateModal = () => {
    if (!isModalOpen || !selectedCandidate) return null;

    return (
      <div
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={() => setIsModalOpen(false)}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[95vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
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
                onClick={() => setIsModalOpen(false)}
                className="text-white hover:bg-indigo-500 rounded-full p-1.5 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Status Steps */}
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

          {/* Details Grid */}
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
                  <p className="text-xs font-medium text-gray-900">{formatDate(selectedCandidate.registration_date)}</p>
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
            <div className="space-y-3 md:col-span-2">
              <h3 className="text-sm font-semibold text-gray-900 border-b pb-1.5">Additional Info</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedCandidate.reason && (
                  <div className="bg-blue-50 p-2 rounded border border-blue-200">
                    <p className="text-[10px] text-blue-700 uppercase font-semibold mb-0.5">Reason</p>
                    <p className="text-xs text-gray-800">{selectedCandidate.reason}</p>
                  </div>
                )}

                {selectedCandidate.interest && (
                  <div className="bg-purple-50 p-2 rounded border border-purple-200">
                    <p className="text-[10px] text-purple-700 uppercase font-semibold mb-0.5">Interest</p>
                    <p className="text-xs text-gray-800">{selectedCandidate.interest}</p>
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

                    <a href={selectedCandidate.resume_url}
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
            </div>

            {/* Notes */}
            {selectedCandidate.notes && (
              <div className="md:col-span-2">
                <h3 className="text-sm font-semibold text-gray-900 border-b pb-1.5 mb-2">Notes</h3>
                <div className="bg-amber-50 border border-amber-200 rounded p-3 max-h-20 overflow-y-auto">
                  <p className="text-xs text-gray-700 whitespace-pre-wrap">{selectedCandidate.notes}</p>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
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
              onClick={() => setIsModalOpen(false)}
              className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-xs font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div >
    );
  };




  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors font-medium group"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Back
              </button>
              <div className="h-8 w-px bg-slate-300"></div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Webinar Details</h1>
                <p className="text-sm text-slate-500">{formatDateTime(webinarDate)}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-6 py-3 rounded-xl shadow-lg">
                <div className="text-xs font-medium opacity-90">Total Candidates</div>
                <div className="text-2xl font-bold">{candidates.length || 0}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="max-w-[1600px] mx-auto px-6 py-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-3 flex-1 min-w-[300px]">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search by name, email, or phone..."
                  className="w-full pl-11 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white transition-all"
                />
              </div>

              {/* Filter Selector */}
              <div className="relative">
                <select
                  value={activeFilterType || ''}
                  onChange={(e) =>
                    setActiveFilterType(e.target.value || null)
                  }
                  className="px-4 py-2.5 text-sm rounded-lg border border-slate-300
      bg-slate-50 hover:bg-white focus:ring-2 focus:ring-indigo-500
      font-medium text-slate-700 shadow-sm cursor-pointer"
                >
                  <option value="">No Filter Highlight</option>
                  <option value="status">Apply Status Filter</option>
                  <option value="intent">Apply Intent Filter</option>
                </select>
              </div>

              {/* SORT */}
              <div className="flex items-center gap-2">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-slate-50"
                >
                  <option value="">No Sorting</option>
                  <option value="date_asc">Sort by Registration Date (ASC)</option>
                  <option value="date_desc">Sort by Registration Date (DESC)</option>
                  <option value="name_asc">Sort by Name (ASC)</option>
                  <option value="name_desc">Sort by Name (DESC)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-3 text-sm text-slate-600">
            Showing <span className="font-semibold text-indigo-600">{filteredCandidates.length}</span> of{' '}
            <span className="font-semibold text-slate-900">{candidates.length}</span> candidates
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="max-w-[1600px] mx-auto px-6 pb-6">
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="relative overflow-x-auto">
            {filterLoading && (
              <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
              </div>
            )}

            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white">
                  <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">ID</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">Name</th>
                  {isAdmin && (
                    // <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">Assigned To</th>
                    <th
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                      style={{ minWidth: '160px' }}
                    >
                      Assigned To
                    </th>

                  )}
                  <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">Registration</th>
                  <th
                    className={`px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider transition-colors
  ${activeFilterType === 'intent'
                        ? 'bg-indigo-600/20 text-white'
                        : ''
                      }`}
                  >



                    <div className="flex justify-center items-center gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-bold tracking-wide
      ${activeFilterType === 'intent'
                            ? 'bg-amber-400 text-indigo-900 shadow'
                            : 'text-white'
                          }`}
                      >
                        <ArrowUpDown className="inline w-3 h-3 mr-1" />
                        INTENT
                      </span>
                    </div>




                    <div className="flex justify-around mt-2">
                      {['PRE', 'WEBINAR', 'POST'].map(label => (
                        <span
                          key={label}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide
        ${activeFilterType === 'intent'
                              ? 'bg-amber-200 text-indigo-900 shadow-sm'
                              : 'text-white'
                            }`}
                        >
                          {label}
                        </span>
                      ))}
                    </div>


                    <div className="flex justify-center mt-2 gap-3">

                      {['pre', 'webinar', 'post'].map(type => (


                        <FilterDropdown
                          value={intentSort[type]}
                          options={[
                            { value: '', label: 'All' },
                            { value: 'high', label: 'High → Low' },
                            { value: 'low', label: 'Low → High' }
                          ]}
                          colorMap={intentColors}
                          onChange={(val) => {
                            setFilterLoading(true);
                            setIntentSort(prev => ({ ...prev, [type]: val }));
                            setTimeout(() => setFilterLoading(false), 500);
                          }}
                        />



                      ))}
                    </div>
                  </th>






                  <th
                    className={`px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider transition-colors
  ${activeFilterType === 'status'
                        ? 'bg-indigo-600/20 text-white'
                        : ''
                      }`}
                  >


                    <div className="flex justify-center items-center gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-bold tracking-wide
      ${activeFilterType === 'status'
                            ? 'bg-emerald-400 text-slate-900 shadow'
                            : 'text-white'
                          }`}
                      >
                        <CheckCircle className="inline w-3 h-3 mr-1" />
                        STATUS
                      </span>
                    </div>




                    <div className="flex justify-around mt-2">
                      {['CONFIRMED', 'ATTENDED', 'CONVERTED'].map(label => (
                        <span
                          key={label}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide
        ${activeFilterType === 'status'
                              ? 'bg-emerald-200 text-slate-900 shadow-sm'
                              : 'text-white'
                            }`}
                        >
                          {label}
                        </span>
                      ))}
                    </div>


                    <div className="flex justify-around mt-1 gap-2">
                      {['confirmed', 'attended', 'converted'].map(status => (


                        <FilterDropdown
                          value={statusFilters[status]}
                          options={[
                            { value: '', label: 'All' },
                            { value: 'yes', label: 'Yes' },
                            { value: 'no', label: 'No' }
                          ]}
                          colorMap={statusColors}
                          onChange={(val) => {
                            setFilterLoading(true);
                            setStatusFilters(prev => ({ ...prev, [status]: val }));
                            setTimeout(() => setFilterLoading(false), 500);
                          }}
                        />



                      ))}
                    </div>
                  </th>

                  {/* <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">Whatsapp Joined</th> */}
                  <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">
                    <div className="flex items-center justify-center gap-1.5">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      WhatsApp Joined
                    </div>
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">Attendance (Duration)</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">QnA</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">Feedback</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider">Certificate</th>



                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ minWidth: '250px' }}>Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {currentCandidates.length === 0 ? (
                  <tr>
                    {/* <td colSpan={isAdmin ? "7" : "6"} className="px-6 py-16 text-center"> */}
                    <td colSpan={isAdmin ? "11" : "10"} className="px-6 py-16 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <Calendar className="w-16 h-16 text-slate-300 mb-4" />
                        <p className="text-slate-500 text-lg font-medium">No candidates found</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  currentCandidates.map((candidate) => (
                    <tr key={candidate.id} className="hover:bg-slate-50 transition-colors">
                      {/* ID */}
                      <td className="px-4 py-3 text-center font-bold text-slate-700">{candidate.id}</td>

                      {/* Name */}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-between gap-3">
                          {/* Left side: Avatar + Info */}
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            {/* Avatar */}
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600
        flex items-center justify-center text-white font-semibold text-sm shadow-md flex-shrink-0">
                              {candidate.first_name.charAt(0)}
                              {candidate.last_name.charAt(0)}
                            </div>

                            {/* Name + Email + Mobile */}
                            <div className="flex-1 min-w-0">
                              <div className="font-semibold text-slate-900 text-sm">
                                {candidate.first_name} {candidate.last_name}
                              </div>

                              <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                <Mail className="w-3 h-3 flex-shrink-0" />
                                <span className="truncate">{candidate.email}</span>
                              </div>

                              <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                <Phone className="w-3 h-3 flex-shrink-0" />
                                {candidate.mobile_number}
                              </div>
                            </div>
                          </div>

                          {/* Right side: Buttons stacked vertically */}
                          <div className="flex flex-col gap-2 flex-shrink-0">
                            {/* VIEW PROFILE BUTTON */}
                            <button
                              onClick={() => {
                                setSelectedCandidate(candidate);
                                setIsModalOpen(true);
                              }}
                              className="flex items-center gap-1 px-3 py-1.5
          bg-indigo-600 hover:bg-indigo-700
          text-white text-xs font-semibold
          rounded-lg shadow transition whitespace-nowrap"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              View Profile
                            </button>

                            {/* VIEW RESUME BUTTON */}
                            {candidate?.resume_url && (
                              <a
                                href={candidate.resume_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 px-3 py-1.5
                            bg-emerald-600 hover:bg-emerald-700
                            text-white text-xs font-semibold
                            rounded-lg shadow transition whitespace-nowrap"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                View Resume
                              </a>
                            )}
                          </div>
                        </div>
                      </td>


                      {/* Assigned To Counselor (Admin Only) */}
                      {isAdmin && (
                        <td className="px-4 py-3">
                          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${candidate.assigned_counsellor_name === 'Not Assigned'
                            ? 'bg-slate-100 text-slate-600'
                            : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                            }`}>
                            <User className="w-3 h-3" />
                            {candidate.assigned_counsellor_name}
                          </div>
                        </td>
                      )}

                      {/* Registration Date */}
                      <td className="px-4 py-3 text-center text-xs text-slate-600">
                        {formatDate(candidate.registration_date)}
                      </td>

                      {/* Intent */}
                      <td className={`px-4 py-3 transition-all ${activeFilterType === 'intent' ? 'bg-orange-50' : ''}`}>
                        <div className="flex justify-around items-center gap-2">
                          {renderIntentCell(candidate, 'pre_intent')}
                          {renderIntentCell(candidate, 'webinar_intent')}
                          {renderIntentCell(candidate, 'post_intent')}
                        </div>
                      </td>

                      {/* Status */}
                      <td className={`px-4 py-3 transition-all ${activeFilterType === 'status' ? 'bg-orange-50' : ''}`}>
                        <div className="flex justify-around items-center gap-4">


                          <div className="flex flex-col items-center justify-start min-h-[58px]">
                            {/* <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={candidate.confirmed === 1}
                                onChange={() =>
                                  handleStatusToggle(candidate.id, 'confirmed', candidate.confirmed === 1)
                                }
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-slate-200 rounded-full peer-checked:bg-blue-600
      after:content-[''] after:absolute after:top-[2px] after:left-[2px]
      after:bg-white after:border after:rounded-full after:h-5 after:w-5
      after:transition-all peer-checked:after:translate-x-full">
                              </div>
                            </label> */}

                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={candidate.confirmed === 1}
                                onChange={() =>
                                  handleStatusToggle(candidate.id, 'confirmed', candidate.confirmed === 1)
                                }
                                className="sr-only peer"
                              />
                              <div
                                className={`w-11 h-6 rounded-full transition-all
      bg-slate-200 peer-checked:bg-blue-600
      after:content-[''] after:absolute after:top-[2px] after:left-[2px]
      after:bg-white after:border after:rounded-full after:h-5 after:w-5
      after:transition-all peer-checked:after:translate-x-full`}
                              />
                            </label>


                            {/* Log space always reserved */}
                            {/* <div className="h-[16px] flex items-center justify-center mt-1">
                              {isAdmin && candidate.status_updaters.confirmed?.length > 0 && (
                                <button
                                  onClick={() =>
                                    setLogsModal({
                                      open: true,
                                      // title: 'Confirmed Logs',
                                      // logs: candidate.status_updaters.confirmed
                                      title: `${intentType === 'pre_intent' ? 'Pre-Webinar' : intentType === 'webinar_intent' ? 'Webinar' : 'Post-Webinar'} Intent Logs`,
                                      logs: candidate.intent_logs[intentType],
                                    })
                                  }
                                  className="text-[11px] text-emerald-600 hover:text-emerald-800 font-medium"
                                >
                                  View Logs
                                </button>
                              )}
                            </div> */}

                            {/* Log space always reserved */}
                            <div className="h-[16px] flex items-center justify-center mt-1">
                              {isAdmin && candidate.status_updaters.confirmed?.length > 0 && (
                                <button
                                  onClick={() =>
                                    setLogsModal({
                                      open: true,
                                      title: 'Confirmed Logs',
                                      logs: candidate.status_updaters.confirmed,
                                      currentUserId: userId
                                    })
                                  }
                                  className="text-[11px] text-emerald-600 hover:text-emerald-800 font-medium"
                                >
                                  View Logs
                                </button>
                              )}
                            </div>
                          </div>


                          {/* Attended */}


                          <div className="flex flex-col items-center justify-start min-h-[58px]">
                            <label
                              className="relative inline-flex items-center cursor-pointer"
                              onClick={(e) => {
                                if (candidate.confirmed !== 1) {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  showToast('First, select Confirmed', 'error');
                                }
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={candidate.attended === 1}
                                onChange={() =>
                                  handleStatusToggle(candidate.id, 'attended', candidate.attended === 1)
                                }
                                className="sr-only peer"
                              />

                              <div
                                className={`w-11 h-6 rounded-full transition-all
      ${candidate.confirmed !== 1
                                    ? 'bg-slate-300 cursor-not-allowed'
                                    : 'bg-slate-200 peer-checked:bg-emerald-600'}
      after:content-[''] after:absolute after:top-[2px] after:left-[2px]
      after:bg-white after:border after:rounded-full after:h-5 after:w-5
      after:transition-all peer-checked:after:translate-x-full`}
                              ></div>
                            </label>

                            {/* Log space always reserved */}
                            {/* <div className="h-[16px] flex items-center justify-center mt-1">
                              {isAdmin && candidate.status_updaters.attended?.length > 0 && (
                                <button
                                  onClick={() =>
                                    setLogsModal({
                                      open: true,
                                      title: 'Attended Logs',
                                      logs: candidate.status_updaters.attended
                                    })
                                  }
                                  className="text-[11px] text-emerald-600 hover:text-emerald-800 font-medium"
                                >
                                  View Logs
                                </button>
                              )}
                            </div> */}
                            <div className="h-[16px] flex items-center justify-center mt-1">
                              {isAdmin && candidate.status_updaters.attended?.length > 0 && (
                                <button
                                  onClick={() =>
                                    setLogsModal({
                                      open: true,
                                      title: 'Attended Logs',
                                      logs: candidate.status_updaters.attended,
                                      currentUserId: userId  // ✅ ADD THIS
                                    })
                                  }
                                  className="text-[11px] text-emerald-600 hover:text-emerald-800 font-medium"
                                >
                                  View Logs
                                </button>
                              )}
                            </div>
                          </div>


                          {/* Converted */}


                          <div className="flex flex-col items-center justify-start min-h-[58px]">
                            {/* <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={candidate.converted === 1}
                                onChange={() =>
                                  handleStatusToggle(candidate.id, 'converted', candidate.converted === 1)
                                }
                                disabled={candidate.attended !== 1}
                                className="sr-only peer"
                              />
                              <div
                                className={`w-11 h-6 rounded-full transition-all
        ${candidate.attended !== 1
                                    ? 'bg-slate-300 cursor-not-allowed'
                                    : 'bg-slate-200 peer-checked:bg-purple-600'}
        after:content-[''] after:absolute after:top-[2px] after:left-[2px]
        after:bg-white after:border after:rounded-full after:h-5 after:w-5
        after:transition-all peer-checked:after:translate-x-full`}
                              />
                            </label> */}


                            <label
                              className="relative inline-flex items-center cursor-pointer"
                              onClick={(e) => {
                                if (candidate.attended !== 1) {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  showToast('First, select Attended', 'error');
                                }
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={candidate.converted === 1}
                                onChange={() =>
                                  handleStatusToggle(candidate.id, 'converted', candidate.converted === 1)
                                }
                                className="sr-only peer"
                              />

                              <div
                                className={`w-11 h-6 rounded-full transition-all
      ${candidate.attended !== 1
                                    ? 'bg-slate-300 cursor-not-allowed'
                                    : 'bg-slate-200 peer-checked:bg-purple-600'}
      after:content-[''] after:absolute after:top-[2px] after:left-[2px]
      after:bg-white after:border after:rounded-full after:h-5 after:w-5
      after:transition-all peer-checked:after:translate-x-full`}
                              />
                            </label>

                            {/* Log space always reserved */}
                            {/* <div className="h-[16px] flex items-center justify-center mt-1">
                              {isAdmin && candidate.status_updaters.converted?.length > 0 && (
                                <button
                                  onClick={() =>
                                    setLogsModal({
                                      open: true,
                                      title: 'Converted Logs',
                                      logs: candidate.status_updaters.converted
                                    })
                                  }
                                  className="text-[11px] text-emerald-600 hover:text-emerald-800 font-medium"
                                >
                                  View Logs
                                </button>
                              )}
                            </div> */}
                            <div className="h-[16px] flex items-center justify-center mt-1">
                              {isAdmin && candidate.status_updaters.converted?.length > 0 && (
                                <button
                                  onClick={() =>
                                    setLogsModal({
                                      open: true,
                                      title: 'Converted Logs',
                                      logs: candidate.status_updaters.converted,
                                      currentUserId: userId  // ✅ ADD THIS
                                    })
                                  }
                                  className="text-[11px] text-emerald-600 hover:text-emerald-800 font-medium"
                                >
                                  View Logs
                                </button>
                              )}
                            </div>
                          </div>

                        </div>
                      </td>


                      {/* Whatsapp Joined */}
                      <td className="px-4 py-3 text-center">
                        {candidate.whatsapp_joined === 1 ? (
                          <span className="inline-flex px-3 py-1 rounded-full bg-green-100 text-green-800 font-semibold text-sm">
                            Yes
                          </span>
                        ) : (
                          <span className="inline-flex px-3 py-1 rounded-full bg-red-100 text-red-800 font-semibold text-sm">
                            No
                          </span>
                        )}
                      </td>

                      {/* Attendance */}
                      <td className="px-4 py-3 text-center">
                        {candidate.attendance_minutes > 0 ? (
                          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {candidate.attendance_formatted}
                          </div>
                        ) : (
                          <span className="text-slate-400 text-sm font-medium">-</span>
                        )}
                      </td>

                      {/* QnA */}
                      <td className="px-4 py-3 text-center">
                        {candidate.qna_data ? (
                          <button
                            onClick={() => setQnaModal({ open: true, data: candidate.qna_data })}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition text-xs font-semibold"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            View
                          </button>
                        ) : (
                          <span className="text-slate-400 text-sm font-medium">-</span>
                        )}
                      </td>

                      {/* Feedback */}
                      <td className="px-4 py-3 text-center">
                        {candidate.feedback_data ? (
                          <button
                            onClick={() => setFeedbackModal({ open: true, data: candidate.feedback_data })}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-lg hover:bg-amber-100 transition text-xs font-semibold"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            View
                          </button>
                        ) : (
                          <span className="text-slate-400 text-sm font-medium">-</span>
                        )}
                      </td>

                      {/* Certificate */}
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${candidate.certificate_eligible === 'Eligible'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-rose-100 text-rose-700'
                          }`}>
                          {candidate.certificate_eligible}
                        </span>
                      </td>



                      {/* Notes */}
                      <td className="px-4 py-3">
                        {editingNoteId === candidate.id ? (
                          <div className="space-y-2">
                            <textarea
                              value={noteText}
                              onChange={(e) => setNoteText(e.target.value)}
                              placeholder="Enter your notes..."
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-xs resize-none"
                              rows="3"
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleSaveNote(candidate.id)}
                                disabled={savingNote}
                                className="flex items-center gap-1 px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-xs font-medium disabled:opacity-50"
                              >
                                <Save className="w-3 h-3" />
                                {savingNote ? 'Saving...' : 'Save'}
                              </button>
                              <button
                                onClick={() => {
                                  setEditingNoteId(null);
                                  setNoteText('');
                                }}
                                disabled={savingNote}
                                className="px-3 py-1 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors text-xs font-medium"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {/* Show all counsellor notes for admin */}
                            {/* {isAdmin && candidate.counsellor_notes && candidate.counsellor_notes.length > 0 && (
                              <CounsellorNotesDisplay
                                notes={candidate.counsellor_notes}
                                currentUserId={userId}
                              />
                            )} */}

                            {/* ADMIN VIEW */}
                            {isAdmin && (
                              <>
                                {/* 1️⃣ Show counsellor notes if they exist */}
                                {candidate.counsellor_notes?.length > 0 && (
                                  <CounsellorNotesDisplay
                                    notes={candidate.counsellor_notes}
                                    currentUserId={userId}
                                  />
                                )}

                                {/* 2️⃣ Fallback: show register_for_webinar.notes if NO counsellor notes */}
                                {candidate.counsellor_notes?.length === 0 && candidate.notes && (
                                  <div className="bg-slate-50 border border-slate-300 rounded-md p-2 text-xs text-slate-700">
                                    <span className="font-semibold text-slate-600">Initial Note:</span>
                                    <div className="mt-1 whitespace-pre-wrap">
                                      {candidate.notes}
                                    </div>
                                  </div>
                                )}
                              </>
                            )}


                            {/* For counsellor: show their own note if exists */}
                            {!isAdmin && candidate.notes && (
                              <div className="bg-slate-50 rounded-lg p-2 border border-slate-200 mb-2">
                                <div className="text-xs text-slate-700 whitespace-pre-wrap">
                                  {candidate.notes}
                                </div>
                              </div>
                            )}

                            {/* Edit button or add button */}
                            <div
                              onClick={() => {
                                // Find current user's note
                                const myNote = candidate.counsellor_notes?.find(n => n.user_id === userId);
                                setEditingNoteId(candidate.id);
                                setNoteText(myNote?.note || candidate.notes || '');
                              }}
                              className="group cursor-pointer"
                            >
                              {(isAdmin && candidate.counsellor_notes?.some(n => n.user_id === userId)) ||
                                (!isAdmin && candidate.notes) ? (
                                <div className="bg-indigo-50 rounded-lg p-2 border border-indigo-300 hover:border-indigo-400 transition-all flex items-center justify-center">
                                  <Edit3 className="w-3 h-3 text-indigo-600 mr-1" />
                                  <span className="text-xs text-indigo-700 font-medium">Edit My Note</span>
                                </div>
                              ) : (
                                <div className="bg-slate-50 rounded-lg p-2 border-2 border-dashed border-slate-300 hover:border-indigo-400 transition-all flex items-center justify-center">
                                  <span className="text-xs text-slate-500 group-hover:text-indigo-600">Click to add note</span>
                                </div>
                              )}
                            </div>

                            {/* View History Button - ADMIN ONLY */}
                            {isAdmin && candidate.notes_logs && candidate.notes_logs.length > 0 && (
                              <button
                                onClick={() =>
                                  setNotesModal({
                                    open: true,
                                    logs: candidate.notes_logs
                                  })
                                }
                                className="flex items-center gap-1 text-[11px] text-indigo-600 hover:text-indigo-800 font-medium transition"
                              >
                                <History className="w-3.5 h-3.5" />
                                View History ({candidate.notes_logs.length})
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredCandidates.length > itemsPerPage && (
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">
                  Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{' '}
                  <span className="font-medium">{Math.min(indexOfLastItem, filteredCandidates.length)}</span> of{' '}
                  <span className="font-medium">{filteredCandidates.length}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${currentPage === 1
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-white text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-300'
                      }`}
                  >
                    Previous
                  </button>

                  <div className="flex gap-1">
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNumber = index + 1;
                      if (
                        pageNumber === 1 ||
                        pageNumber === totalPages ||
                        (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                      ) {
                        return (
                          <button
                            key={pageNumber}
                            onClick={() => setCurrentPage(pageNumber)}
                            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${currentPage === pageNumber
                              ? 'bg-indigo-600 text-white'
                              : 'bg-white text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-300'
                              }`}
                          >
                            {pageNumber}
                          </button>
                        );
                      } else if (pageNumber === currentPage - 2 || pageNumber === currentPage + 2) {
                        return <span key={pageNumber} className="px-2 py-2 text-slate-400">...</span>;
                      }
                      return null;
                    })}
                  </div>

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${currentPage === totalPages
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-white text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-300'
                      }`}
                  >
                    Next
                  </button>
                </div>

                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white"
                >
                  <option value="10">10 / page</option>
                  <option value="25">25 / page</option>
                  <option value="50">50 / page</option>
                  <option value="100">100 / page</option>
                </select>
              </div>
            </div>
          )}


          <LogsModal
            open={logsModal.open}
            title={logsModal.title}
            logs={logsModal.logs}
            currentUserId={userId} // Pass current user ID
            onClose={() => setLogsModal({ open: false, title: '', logs: [] })}
          />

          <NotesHistoryModal
            open={notesModal.open}
            logs={notesModal.logs}
            currentUserId={userId} // Pass current user ID
            onClose={() => setNotesModal({ open: false, logs: [] })}
          />

          <QnAModal
            open={qnaModal.open}
            data={qnaModal.data}
            onClose={() => setQnaModal({ open: false, data: null })}
          />

          <FeedbackModal
            open={feedbackModal.open}
            data={feedbackModal.data}
            onClose={() => setFeedbackModal({ open: false, data: null })}
          />

          <CandidateModal />

        </div>
      </div>
    </div >
  );
};

export default WebinarDetail;