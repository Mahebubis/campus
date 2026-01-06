// import React, { useState } from 'react';
// import { FaBuilding, FaMapMarkerAlt, FaCalendar, FaChevronRight, FaFilter, FaPlus } from 'react-icons/fa';

// const Companies = () => {
//   const [filter, setFilter] = useState('all');

//   const drives = [
//     {
//       id: 1,
//       company: 'Tech Mahindra',
//       logo: 'TM',
//       role: 'Software Engineer',
//       status: 'Application Received / Shortlisted',
//       statusType: 'success',
//       department: 'Computer Science',
//       applicants: 45,
//       color: 'from-red-500 to-orange-500'
//     },
//     {
//       id: 2,
//       company: 'Techo Corp',
//       logo: 'TC',
//       role: 'Sales Executive',
//       status: 'Application Received',
//       statusType: 'info',
//       department: 'Business',
//       applicants: 28,
//       color: 'from-blue-500 to-cyan-500'
//     },
//     {
//       id: 3,
//       company: 'Infosys',
//       logo: 'I',
//       role: 'Systems Engineer',
//       status: 'Application Received / Shortlisted',
//       statusType: 'success',
//       department: 'All Branches',
//       applicants: 52,
//       color: 'from-indigo-600 to-blue-600'
//     },
//     {
//       id: 4,
//       company: 'TCS',
//       logo: 'T',
//       role: 'Digital Engineer',
//       status: 'Application Received / Shortlisted',
//       statusType: 'success',
//       department: 'IT & Computer Science',
//       applicants: 68,
//       color: 'from-purple-600 to-indigo-600'
//     },
//     {
//       id: 5,
//       company: 'Wipro',
//       logo: 'W',
//       role: 'Project Engineer',
//       status: 'Application Received / Shortlisted',
//       statusType: 'success',
//       department: 'Engineering',
//       applicants: 35,
//       color: 'from-green-500 to-emerald-500'
//     },
//     {
//       id: 6,
//       company: 'Cognizant',
//       logo: 'C',
//       role: 'Programmer Analyst',
//       status: 'Application Received',
//       statusType: 'info',
//       department: 'Computer Science',
//       applicants: 42,
//       color: 'from-blue-600 to-indigo-600'
//     },
//     {
//       id: 7,
//       company: 'Amazon',
//       logo: 'A',
//       role: 'SDE-1',
//       status: 'Application Received / Shortlisted',
//       statusType: 'success',
//       department: 'Computer Science',
//       applicants: 15,
//       color: 'from-yellow-500 to-orange-500'
//     },
//     {
//       id: 8,
//       company: 'Adobe',
//       logo: 'AD',
//       role: 'Software Engineer',
//       status: 'Application Received',
//       statusType: 'info',
//       department: 'Computer Science',
//       applicants: 12,
//       color: 'from-red-600 to-pink-600'
//     },
//     {
//       id: 9,
//       company: 'Flipkart',
//       logo: 'F',
//       role: 'Backend Developer',
//       status: 'Application Received',
//       statusType: 'info',
//       department: 'IT',
//       applicants: 22,
//       color: 'from-yellow-400 to-orange-400'
//     },
//   ];

//   const filteredDrives = filter === 'all' 
//     ? drives 
//     : drives.filter(drive => drive.statusType === filter);

//   return (
//     <div className="space-y-6 animate-fade-in">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//             Company Drives
//           </h1>
//           <p className="text-gray-600 mt-1">Manage recruitment drives and partnerships</p>
//         </div>
//         <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2">
//           <FaPlus />
//           Add New Company
//         </button>
//       </div>

//       {/* Filters */}
//       <div className="bg-white rounded-2xl p-6 shadow-lg">
//         <div className="flex flex-wrap items-center gap-3">
//           <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
//             <FaFilter />
//             Filter by Status:
//           </span>
//           <button
//             onClick={() => setFilter('all')}
//             className={`px-4 py-2 rounded-lg font-medium transition-all ${
//               filter === 'all'
//                 ? 'bg-blue-600 text-white shadow-md'
//                 : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//             }`}
//           >
//             All ({drives.length})
//           </button>
//           <button
//             onClick={() => setFilter('success')}
//             className={`px-4 py-2 rounded-lg font-medium transition-all ${
//               filter === 'success'
//                 ? 'bg-green-600 text-white shadow-md'
//                 : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//             }`}
//           >
//             Shortlisted ({drives.filter(d => d.statusType === 'success').length})
//           </button>
//           <button
//             onClick={() => setFilter('info')}
//             className={`px-4 py-2 rounded-lg font-medium transition-all ${
//               filter === 'info'
//                 ? 'bg-blue-600 text-white shadow-md'
//                 : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//             }`}
//           >
//             Received ({drives.filter(d => d.statusType === 'info').length})
//           </button>
//         </div>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-600 font-medium">Active Drives</p>
//               <p className="text-3xl font-bold text-gray-900 mt-2">{drives.length}</p>
//             </div>
//             <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
//               <FaBuilding className="text-white text-2xl" />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.1s' }}>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-600 font-medium">Total Applicants</p>
//               <p className="text-3xl font-bold text-gray-900 mt-2">
//                 {drives.reduce((sum, drive) => sum + drive.applicants, 0)}
//               </p>
//             </div>
//             <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
//               <FaCalendar className="text-white text-2xl" />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.2s' }}>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-600 font-medium">Shortlisted</p>
//               <p className="text-3xl font-bold text-gray-900 mt-2">
//                 {drives.filter(d => d.statusType === 'success').length}
//               </p>
//             </div>
//             <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
//               <FaMapMarkerAlt className="text-white text-2xl" />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Drives List */}
//       <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-up" style={{ animationDelay: '0.3s' }}>
//         <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
//           <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//             Active Company Drives
//           </h2>
//         </div>

//         <div className="divide-y divide-gray-200">
//           {filteredDrives.map((drive, index) => (
//             <div
//               key={drive.id}
//               className="px-6 py-5 hover:bg-gray-50 transition-all cursor-pointer group animate-slide-right"
//               style={{ animationDelay: `${index * 0.05}s` }}
//             >
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-4 flex-1">
//                   {/* Company Logo */}
//                   <div className={`w-14 h-14 bg-gradient-to-br ${drive.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-xl transition-all transform group-hover:scale-110`}>
//                     {drive.logo}
//                   </div>

//                   {/* Company Info */}
//                   <div className="flex-1">
//                     <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
//                       {drive.company}
//                     </h3>
//                     <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
//                       <span className="flex items-center gap-1">
//                         <FaMapMarkerAlt className="text-gray-400" />
//                         {drive.department}
//                       </span>
//                       <span className="font-medium">{drive.role}</span>
//                       <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
//                         {drive.applicants} applicants
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Status & Action */}
//                 <div className="flex items-center gap-4">
//                   <div className="text-right">
//                     <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${
//                       drive.statusType === 'success'
//                         ? 'bg-green-100 text-green-800'
//                         : 'bg-blue-100 text-blue-800'
//                     }`}>
//                       {drive.status}
//                     </span>
//                     <p className="text-xs text-gray-500 mt-1">Status</p>
//                   </div>

//                   <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
//                     <FaChevronRight className="h-5 w-5" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {filteredDrives.length === 0 && (
//           <div className="px-6 py-12 text-center">
//             <p className="text-gray-500">No drives found matching the selected filter.</p>
//           </div>
//         )}
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-between bg-white rounded-2xl px-6 py-4 shadow-lg">
//         <p className="text-sm text-gray-700">
//           Showing <span className="font-semibold">1</span> to <span className="font-semibold">{filteredDrives.length}</span> of{' '}
//           <span className="font-semibold">{drives.length}</span> results
//         </p>
//         <div className="flex gap-2">
//           <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
//             Previous
//           </button>
//           <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
//             1
//           </button>
//           <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Companies;













import React, { useState, useEffect } from 'react';
import { FaBuilding, FaMapMarkerAlt, FaCalendar, FaChevronRight, FaFilter, FaPlus, FaTimes, FaUpload, FaEdit, FaTrash, FaUsers, FaEnvelope } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import apiService from '../../services/api';
import { useNavigate } from 'react-router-dom';

const Companies = () => {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [stats, setStats] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [logoType, setLogoType] = useState('url'); // 'url' or 'upload'
  const [logoPreview, setLogoPreview] = useState('');
  const [formData, setFormData] = useState({
    companyName: '',
    role: '',
    department: '',
    status: 'Active',
    applicants: 0,
    packageMin: '',
    packageMax: '',
    logoUrl: '',
    logoFile: null
  });

  const departments = ['Computer Science', 'Information Tech', 'Electronics', 'Mechanical', 'Civil', 'All Branches', 'Engineering', 'Business'];
  const statuses = ['Active', 'Shortlisted', 'Received', 'Closed'];

  // Predefined gradient colors for companies
  const gradientColors = [
    'from-red-500 to-orange-500',
    'from-blue-500 to-cyan-500',
    'from-indigo-600 to-blue-600',
    'from-purple-600 to-indigo-600',
    'from-green-500 to-emerald-500',
    'from-blue-600 to-indigo-600',
    'from-yellow-500 to-orange-500',
    'from-red-600 to-pink-600',
    'from-yellow-400 to-orange-400',
    'from-teal-500 to-green-500'
  ];

  // Fetch companies on mount
  useEffect(() => {
    fetchCompanies();
  }, []);

  // Apply filter
  useEffect(() => {
    applyFilter();
  }, [companies, filter]);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const response = await apiService.getCompanies(filter);

      if (response.success) {
        // Add gradient colors to companies
        const companiesWithColors = response.data.companies.map((company, index) => ({
          ...company,
          color: gradientColors[index % gradientColors.length]
        }));

        setCompanies(companiesWithColors);
        setStats(response.data.stats);
      }
    } catch (error) {
      toast.error('Failed to fetch companies');
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilter = () => {
    if (filter === 'all') {
      setFilteredCompanies(companies);
    } else {
      setFilteredCompanies(companies.filter(c => c.statusType === filter));
    }
  };

  // Open Add Modal
  const openAddModal = () => {
    setModalMode('add');
    setLogoType('url');
    setLogoPreview('');
    setFormData({
      companyName: '',
      role: '',
      department: '',
      status: 'Active',
      applicants: 0,
      packageMin: '',
      packageMax: '',
      logoUrl: '',
      logoFile: null
    });
    setShowModal(true);
  };

  // Open Edit Modal
  const openEditModal = (company) => {
    setModalMode('edit');
    setSelectedCompany(company);
    setLogoType('url');
    setLogoPreview(company.logo);
    setFormData({
      companyName: company.company,
      role: company.role,
      department: company.department,
      status: company.status,
      applicants: company.applicants,
      packageMin: company.packageRange?.split('-')[0]?.replace('₹', '').replace(' LPA', '').trim() || '',
      packageMax: company.packageRange?.split('-')[1]?.replace(' LPA', '').trim() || '',
      logoUrl: company.logo,
      logoFile: null
    });
    setShowModal(true);
  };

  // Open Detail Modal (when clicking row)
  // const openDetailModal = (company) => {
  //   setSelectedCompany(company);
  //   setShowDetailModal(true);
  // };
  // Open Detail Page (when clicking row) - NAVIGATE TO NEW PAGE
  const openDetailModal = (company) => {
    navigate(`/companies/${company.id}`, { state: { company } });
  };

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle logo URL change
  const handleLogoUrlChange = (e) => {
    const url = e.target.value;
    setFormData(prev => ({ ...prev, logoUrl: url }));
    setLogoPreview(url);
  };

  // Handle logo file upload
  const handleLogoFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file');
        return;
      }

      // Validate file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Image size should be less than 2MB');
        return;
      }

      setFormData(prev => ({ ...prev, logoFile: file }));

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.companyName || !formData.role || !formData.department) {
      toast.error('Please fill all required fields');
      return;
    }

    const loadingToast = toast.loading(modalMode === 'add' ? 'Adding company...' : 'Updating company...');

    try {
      const submitData = {
        companyName: formData.companyName,
        role: formData.role,
        department: formData.department,
        status: formData.status,
        applicants: parseInt(formData.applicants) || 0,
        packageMin: parseFloat(formData.packageMin) || 0,
        packageMax: parseFloat(formData.packageMax) || 0,
        logo: logoType === 'url' ? formData.logoUrl : logoPreview
      };

      let response;

      if (modalMode === 'add') {
        response = await apiService.createCompany(submitData);
      } else {
        response = await apiService.updateCompany(selectedCompany.id, submitData);
      }

      if (response.success) {
        toast.success(response.message, { id: loadingToast });
        setShowModal(false);
        fetchCompanies();
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      toast.error(error.message || 'Operation failed', { id: loadingToast });
    }
  };

  // Handle delete
  const handleDelete = async (company) => {
    if (!window.confirm(`Are you sure you want to delete ${company.company}?`)) {
      return;
    }

    const loadingToast = toast.loading('Deleting company...');

    try {
      const response = await apiService.deleteCompany(company.id);

      if (response.success) {
        toast.success(response.message, { id: loadingToast });
        setShowDetailModal(false);
        fetchCompanies();
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      toast.error(error.message || 'Delete failed', { id: loadingToast });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading companies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
            Company Drives
          </h1>
          <p className="text-gray-600 mt-1">Manage recruitment drives and partnerships</p>
        </div>
        <button
          onClick={openAddModal}
          className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
        >
          <FaPlus />
          Add New Company
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <FaFilter />
            Filter by Status:
          </span>
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'all'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            All ({companies.length})
          </button>
          <button
            onClick={() => setFilter('success')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'success'
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            Shortlisted ({companies.filter(d => d.statusType === 'success').length})
          </button>
          <button
            onClick={() => setFilter('info')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'info'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            Received ({companies.filter(d => d.statusType === 'info').length})
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Active Drives</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalDrives || 0}</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaBuilding className="text-white text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Applicants</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalApplicants || 0}</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaCalendar className="text-white text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Shortlisted</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.shortlisted || 0}</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaMapMarkerAlt className="text-white text-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Drives List */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
            Active Company Drives
          </h2>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredCompanies.length > 0 ? (
            filteredCompanies.map((drive, index) => (
              <div
                key={drive.id}
                onClick={() => openDetailModal(drive)}
                className="px-6 py-5 hover:bg-gray-50 transition-all cursor-pointer group animate-slide-right"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    {/* Company Logo */}
                    <div className={`w-14 h-14 bg-gradient-to-br ${drive.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-xl transition-all transform group-hover:scale-110`}>
                      {drive.logo}
                    </div>

                    {/* Company Info */}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {drive.company}
                      </h3>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <FaMapMarkerAlt className="text-gray-400" />
                          {drive.department}
                        </span>
                        <span className="font-medium">{drive.role}</span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                          {drive.applicants} applicants
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status & Action */}
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${drive.statusType === 'success'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                        }`}>
                        {drive.status}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">{drive.packageRange}</p>
                    </div>

                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                      <FaChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-12 text-center">
              <p className="text-gray-500">No drives found matching the selected filter.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-2xl font-bold">
                {modalMode === 'add' ? 'Add New Company' : 'Edit Company'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Logo Section */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Logo
                </label>

                {/* Logo Type Selector */}
                <div className="flex gap-3 mb-3">
                  <button
                    type="button"
                    onClick={() => setLogoType('url')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${logoType === 'url'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 border border-gray-300'
                      }`}
                  >
                    Logo URL
                  </button>
                  <button
                    type="button"
                    onClick={() => setLogoType('upload')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${logoType === 'upload'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 border border-gray-300'
                      }`}
                  >
                    Upload Logo
                  </button>
                </div>

                {/* Logo URL Input */}
                {logoType === 'url' && (
                  <input
                    type="text"
                    name="logoUrl"
                    value={formData.logoUrl}
                    onChange={handleLogoUrlChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="https://example.com/logo.png or initials (e.g., TC)"
                  />
                )}

                {/* Logo Upload Input */}
                {logoType === 'upload' && (
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoFileChange}
                      className="hidden"
                      id="logoUpload"
                    />
                    <label
                      htmlFor="logoUpload"
                      className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all"
                    >
                      <FaUpload className="text-gray-400" />
                      <span className="text-gray-600">Click to upload logo (max 2MB)</span>
                    </label>
                  </div>
                )}

                {/* Logo Preview */}
                {logoPreview && (
                  <div className="mt-3 flex justify-center">
                    {logoPreview.startsWith('data:') || logoPreview.startsWith('http') ? (
                      <img
                        src={logoPreview}
                        alt="Logo preview"
                        className="w-20 h-20 object-contain rounded-lg border-2 border-gray-200"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-2xl">
                        {logoPreview}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="Tech Mahindra"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role/Position <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="Software Engineer"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    {statuses.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Number of Applicants
                  </label>
                  <input
                    type="number"
                    name="applicants"
                    value={formData.applicants}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="0"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Package (Min LPA)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    name="packageMin"
                    value={formData.packageMin}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="3.5"
                    min="0"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Package (Max LPA)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    name="packageMax"
                    value={formData.packageMax}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="8.0"
                    min="0"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg"
                >
                  {modalMode === 'add' ? 'Add Company' : 'Update Company'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal (when clicking row) */}
      {/* {showDetailModal && selectedCompany && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-2xl font-bold">Company Details</h2>
              <button 
                onClick={() => setShowDetailModal(false)}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-6 space-y-6">
              
              <div className="flex items-center gap-4 pb-6 border-b">
                <div className={`w-20 h-20 bg-gradient-to-br ${selectedCompany.color} rounded-xl flex items-center justify-center text-white font-bold text-3xl shadow-lg`}>
                  {selectedCompany.logo}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900">{selectedCompany.company}</h3>
                  <p className="text-gray-600">{selectedCompany.role}</p>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mt-2 ${
                    selectedCompany.statusType === 'success'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {selectedCompany.status}
                  </span>
                </div>
              </div>

              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="font-semibold text-gray-900">{selectedCompany.department}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Package Range</p>
                  <p className="font-semibold text-green-600">{selectedCompany.packageRange}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg col-span-2">
                  <p className="text-sm text-gray-600">Total Applicants</p>
                  <div className="flex items-center gap-2 mt-1">
                    <FaUsers className="text-blue-600 text-xl" />
                    <p className="font-bold text-blue-600 text-2xl">{selectedCompany.applicants}</p>
                  </div>
                </div>
              </div>

              
              <div className="grid grid-cols-3 gap-3 pt-4 border-t">
                <button
                  onClick={() => {
                    setShowDetailModal(false);
                    openEditModal(selectedCompany);
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all"
                >
                  <FaEdit />
                  Edit
                </button>
                <button
                  onClick={() => toast.success('Email functionality coming soon!')}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-all"
                >
                  <FaEnvelope />
                  Contact
                </button>
                <button
                  onClick={() => handleDelete(selectedCompany)}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-all"
                >
                  <FaTrash />
                  Delete
                </button>
              </div>

              
              <button
                onClick={() => toast.info('Applicant management coming soon!')}
                className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <FaUsers />
                View All Applicants
              </button>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default Companies;