// import React, { useState } from 'react';
// import { FaSearch, FaFilter, FaDownload, FaEye, FaEdit, FaEnvelope, FaPhone, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// const Students = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [filterDepartment, setFilterDepartment] = useState('all');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const studentsPerPage = 10;

//   // All students data
//   const allStudents = [
//     { id: 1, rollNo: 'CS001', name: 'Rahul Sharma', email: 'rahul@bvec.edu', phone: '+91 98765 43210', department: 'Computer Science', semester: '8th', cgpa: 8.5, status: 'Placed', company: 'Google', package: '₹32 LPA', skills: 85 },
//     { id: 2, rollNo: 'CS002', name: 'Priya Patel', email: 'priya@bvec.edu', phone: '+91 98765 43211', department: 'Computer Science', semester: '8th', cgpa: 8.8, status: 'Placed', company: 'Microsoft', package: '₹28 LPA', skills: 88 },
//     { id: 3, rollNo: 'ME001', name: 'Amit Kumar', email: 'amit@bvec.edu', phone: '+91 98765 43212', department: 'Mechanical', semester: '8th', cgpa: 7.2, status: 'Placed', company: 'L&T', package: '₹6 LPA', skills: 72 },
//     { id: 4, rollNo: 'EC001', name: 'Sneha Reddy', email: 'sneha@bvec.edu', phone: '+91 98765 43213', department: 'Electronics', semester: '8th', cgpa: 8.1, status: 'In Process', company: 'TCS', package: '-', skills: 78 },
//     { id: 5, rollNo: 'CS003', name: 'Vikram Singh', email: 'vikram@bvec.edu', phone: '+91 98765 43214', department: 'Computer Science', semester: '8th', cgpa: 7.8, status: 'Placed', company: 'Infosys', package: '₹8 LPA', skills: 80 },
//     { id: 6, rollNo: 'IT001', name: 'Ananya Gupta', email: 'ananya@bvec.edu', phone: '+91 98765 43215', department: 'Information Tech', semester: '8th', cgpa: 9.1, status: 'Placed', company: 'Amazon', package: '₹35 LPA', skills: 92 },
//     { id: 7, rollNo: 'CE001', name: 'Rohan Desai', email: 'rohan@bvec.edu', phone: '+91 98765 43216', department: 'Civil', semester: '8th', cgpa: 7.5, status: 'In Process', company: '-', package: '-', skills: 70 },
//     { id: 8, rollNo: 'CS004', name: 'Kavya Menon', email: 'kavya@bvec.edu', phone: '+91 98765 43217', department: 'Computer Science', semester: '8th', cgpa: 8.4, status: 'Placed', company: 'Adobe', package: '₹22 LPA', skills: 86 },
//     { id: 9, rollNo: 'ME002', name: 'Arjun Nair', email: 'arjun@bvec.edu', phone: '+91 98765 43218', department: 'Mechanical', semester: '8th', cgpa: 7.0, status: 'Open', company: '-', package: '-', skills: 68 },
//     { id: 10, rollNo: 'EC002', name: 'Divya Iyer', email: 'divya@bvec.edu', phone: '+91 98765 43219', department: 'Electronics', semester: '8th', cgpa: 8.3, status: 'In Process', company: 'Intel', package: '-', skills: 82 },
//     { id: 11, rollNo: 'IT002', name: 'Karthik Rao', email: 'karthik@bvec.edu', phone: '+91 98765 43220', department: 'Information Tech', semester: '8th', cgpa: 7.9, status: 'Placed', company: 'Wipro', package: '₹7.5 LPA', skills: 75 },
//     { id: 12, rollNo: 'CS005', name: 'Meera Shah', email: 'meera@bvec.edu', phone: '+91 98765 43221', department: 'Computer Science', semester: '8th', cgpa: 8.7, status: 'Placed', company: 'Flipkart', package: '₹18 LPA', skills: 87 },
//     { id: 13, rollNo: 'CE002', name: 'Aditya Joshi', email: 'aditya@bvec.edu', phone: '+91 98765 43222', department: 'Civil', semester: '8th', cgpa: 7.3, status: 'Open', company: '-', package: '-', skills: 69 },
//     { id: 14, rollNo: 'ME003', name: 'Pooja Kapoor', email: 'pooja@bvec.edu', phone: '+91 98765 43223', department: 'Mechanical', semester: '8th', cgpa: 7.6, status: 'In Process', company: 'Bosch', package: '-', skills: 73 },
//     { id: 15, rollNo: 'CS006', name: 'Sanjay Verma', email: 'sanjay@bvec.edu', phone: '+91 98765 43224', department: 'Computer Science', semester: '8th', cgpa: 8.2, status: 'Placed', company: 'Cognizant', package: '₹9 LPA', skills: 81 },
//     { id: 16, rollNo: 'EC003', name: 'Neha Pillai', email: 'neha@bvec.edu', phone: '+91 98765 43225', department: 'Electronics', semester: '8th', cgpa: 7.8, status: 'Open', company: '-', package: '-', skills: 76 },
//     { id: 17, rollNo: 'IT003', name: 'Rajesh Kumar', email: 'rajesh@bvec.edu', phone: '+91 98765 43226', department: 'Information Tech', semester: '8th', cgpa: 8.6, status: 'Placed', company: 'HCL', package: '₹8.5 LPA', skills: 83 },
//     { id: 18, rollNo: 'CS007', name: 'Anjali Bose', email: 'anjali@bvec.edu', phone: '+91 98765 43227', department: 'Computer Science', semester: '8th', cgpa: 8.9, status: 'Placed', company: 'Netflix', package: '₹40 LPA', skills: 90 },
//     { id: 19, rollNo: 'ME004', name: 'Manish Agarwal', email: 'manish@bvec.edu', phone: '+91 98765 43228', department: 'Mechanical', semester: '8th', cgpa: 7.1, status: 'Open', company: '-', package: '-', skills: 67 },
//     { id: 20, rollNo: 'CE003', name: 'Ritu Singh', email: 'ritu@bvec.edu', phone: '+91 98765 43229', department: 'Civil', semester: '8th', cgpa: 7.7, status: 'In Process', company: 'Tata Steel', package: '-', skills: 74 },
//     { id: 21, rollNo: 'CS008', name: 'Deepak Malhotra', email: 'deepak@bvec.edu', phone: '+91 98765 43230', department: 'Computer Science', semester: '8th', cgpa: 8.3, status: 'Placed', company: 'Oracle', package: '₹16 LPA', skills: 84 },
//     { id: 22, rollNo: 'EC004', name: 'Swati Nanda', email: 'swati@bvec.edu', phone: '+91 98765 43231', department: 'Electronics', semester: '8th', cgpa: 8.0, status: 'Placed', company: 'Samsung', package: '₹14 LPA', skills: 79 },
//     { id: 23, rollNo: 'IT004', name: 'Nikhil Mehta', email: 'nikhil@bvec.edu', phone: '+91 98765 43232', department: 'Information Tech', semester: '8th', cgpa: 7.4, status: 'Open', company: '-', package: '-', skills: 71 },
//     { id: 24, rollNo: 'CS009', name: 'Ishita Pandey', email: 'ishita@bvec.edu', phone: '+91 98765 43233', department: 'Computer Science', semester: '8th', cgpa: 8.8, status: 'Placed', company: 'Uber', package: '₹26 LPA', skills: 89 },
//     { id: 25, rollNo: 'ME005', name: 'Gaurav Saxena', email: 'gaurav@bvec.edu', phone: '+91 98765 43234', department: 'Mechanical', semester: '8th', cgpa: 7.2, status: 'In Process', company: 'Siemens', package: '-', skills: 72 },
//   ];

//   // Filter students
//   const filteredStudents = allStudents.filter(student => {
//     const matchesSearch = 
//       student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       student.email.toLowerCase().includes(searchTerm.toLowerCase());
    
//     const matchesDepartment = filterDepartment === 'all' || student.department === filterDepartment;
//     const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
    
//     return matchesSearch && matchesDepartment && matchesStatus;
//   });

//   // Pagination
//   const indexOfLastStudent = currentPage * studentsPerPage;
//   const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
//   const currentStudents = filteredStudents.slice(indexOfFirstStudent, indexOfLastStudent);
//   const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const departments = ['all', 'Computer Science', 'Information Tech', 'Electronics', 'Mechanical', 'Civil'];
//   const statuses = ['all', 'Placed', 'In Process', 'Open'];

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'Placed': return 'bg-green-100 text-green-800';
//       case 'In Process': return 'bg-yellow-100 text-yellow-800';
//       case 'Open': return 'bg-gray-100 text-gray-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   return (
//     <div className="space-y-6 animate-fade-in">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//             All Students
//           </h1>
//           <p className="text-gray-600 mt-1">Manage and track student placement status</p>
//         </div>
//         <div className="flex gap-3">
//           <button className="px-6 py-2.5 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all flex items-center gap-2">
//             <FaDownload />
//             Export Data
//           </button>
//           <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
//             Add Student
//           </button>
//         </div>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-600 font-medium">Total Students</p>
//               <p className="text-3xl font-bold text-gray-900 mt-2">{allStudents.length}</p>
//             </div>
//             <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
//               <FaSearch className="text-white text-2xl" />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.1s' }}>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-600 font-medium">Placed</p>
//               <p className="text-3xl font-bold text-green-600 mt-2">
//                 {allStudents.filter(s => s.status === 'Placed').length}
//               </p>
//             </div>
//             <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
//               <FaSearch className="text-white text-2xl" />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.2s' }}>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-600 font-medium">In Process</p>
//               <p className="text-3xl font-bold text-yellow-600 mt-2">
//                 {allStudents.filter(s => s.status === 'In Process').length}
//               </p>
//             </div>
//             <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
//               <FaSearch className="text-white text-2xl" />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.3s' }}>
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-600 font-medium">Open</p>
//               <p className="text-3xl font-bold text-gray-600 mt-2">
//                 {allStudents.filter(s => s.status === 'Open').length}
//               </p>
//             </div>
//             <div className="w-14 h-14 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center shadow-lg">
//               <FaSearch className="text-white text-2xl" />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Search and Filters */}
//       <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.4s' }}>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//           {/* Search */}
//           <div className="md:col-span-2">
//             <div className="relative">
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <FaSearch className="text-gray-400" />
//               </div>
//               <input
//                 type="text"
//                 placeholder="Search by name, roll number, or email..."
//                 value={searchTerm}
//                 onChange={(e) => {
//                   setSearchTerm(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
//               />
//             </div>
//           </div>
          
//           {/* Department Filter */}
//           <div>
//             <select
//               value={filterDepartment}
//               onChange={(e) => {
//                 setFilterDepartment(e.target.value);
//                 setCurrentPage(1);
//               }}
//               className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
//             >
//               {departments.map(dept => (
//                 <option key={dept} value={dept}>
//                   {dept === 'all' ? 'All Departments' : dept}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Status Filter */}
//           <div>
//             <select
//               value={filterStatus}
//               onChange={(e) => {
//                 setFilterStatus(e.target.value);
//                 setCurrentPage(1);
//               }}
//               className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
//             >
//               {statuses.map(status => (
//                 <option key={status} value={status}>
//                   {status === 'all' ? 'All Status' : status}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* Results Count */}
//         <div className="mt-4 text-sm text-gray-600">
//           Showing {indexOfFirstStudent + 1}-{Math.min(indexOfLastStudent, filteredStudents.length)} of {filteredStudents.length} students
//         </div>
//       </div>

//       {/* Students Table */}
//       <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-up" style={{ animationDelay: '0.5s' }}>
//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Roll No</th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Student</th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Department</th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">CGPA</th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Company</th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Package</th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {currentStudents.map((student, index) => (
//                 <tr
//                   key={student.id}
//                   className="hover:bg-blue-50 transition-colors animate-slide-up"
//                   style={{ animationDelay: `${index * 0.05}s` }}
//                 >
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className="text-sm font-medium text-gray-900">{student.rollNo}</span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <div className="flex items-center">
//                       <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
//                         {student.name.split(' ').map(n => n[0]).join('')}
//                       </div>
//                       <div className="ml-3">
//                         <p className="text-sm font-medium text-gray-900">{student.name}</p>
//                         <p className="text-xs text-gray-500">{student.email}</p>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className="text-sm text-gray-900">{student.department}</span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className="text-sm font-semibold text-gray-900">{student.cgpa}</span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(student.status)}`}>
//                       {student.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className="text-sm text-gray-900">{student.company}</span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span className="text-sm font-semibold text-green-600">{student.package}</span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm">
//                     <div className="flex items-center gap-2">
//                       <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all" title="View Details">
//                         <FaEye />
//                       </button>
//                       <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-all" title="Edit">
//                         <FaEdit />
//                       </button>
//                       <button className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-all" title="Email">
//                         <FaEnvelope />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination */}
//         <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
//           <div className="flex items-center justify-between">
//             <div className="text-sm text-gray-700">
//               Page <span className="font-semibold">{currentPage}</span> of <span className="font-semibold">{totalPages}</span>
//             </div>
//             <div className="flex gap-2">
//               <button
//                 onClick={() => handlePageChange(currentPage - 1)}
//                 disabled={currentPage === 1}
//                 className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
//               >
//                 <FaChevronLeft /> Previous
//               </button>
              
//               {/* Page Numbers */}
//               <div className="hidden md:flex gap-2">
//                 {[...Array(Math.min(5, totalPages))].map((_, i) => {
//                   let pageNum;
//                   if (totalPages <= 5) {
//                     pageNum = i + 1;
//                   } else if (currentPage <= 3) {
//                     pageNum = i + 1;
//                   } else if (currentPage >= totalPages - 2) {
//                     pageNum = totalPages - 4 + i;
//                   } else {
//                     pageNum = currentPage - 2 + i;
//                   }
                  
//                   return (
//                     <button
//                       key={i}
//                       onClick={() => handlePageChange(pageNum)}
//                       className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
//                         currentPage === pageNum
//                           ? 'bg-blue-600 text-white'
//                           : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
//                       }`}
//                     >
//                       {pageNum}
//                     </button>
//                   );
//                 })}
//               </div>

//               <button
//                 onClick={() => handlePageChange(currentPage + 1)}
//                 disabled={currentPage === totalPages}
//                 className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
//               >
//                 Next <FaChevronRight />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* No Results */}
//       {filteredStudents.length === 0 && (
//         <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
//           <p className="text-gray-500 text-lg">No students found matching your filters.</p>
//           <button
//             onClick={() => {
//               setSearchTerm('');
//               setFilterDepartment('all');
//               setFilterStatus('all');
//               setCurrentPage(1);
//             }}
//             className="mt-4 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
//           >
//             Clear Filters
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Students;













import React, { useState, useEffect } from 'react';
import { FaSearch, FaDownload, FaEye, FaEdit, FaEnvelope, FaChevronLeft, FaChevronRight, FaTimes, FaPlus, FaTrash } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import apiService from '../../services/api';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [pagination, setPagination] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formData, setFormData] = useState({
    rollNo: '',
    name: '',
    email: '',
    phone: '',
    department: '',
    semester: '',
    cgpa: '',
    status: 'Open',
    company: '',
    package: '',
    skills: '',
    gender: ''
  });

  const studentsPerPage = 10;
  const departments = ['Computer Science', 'Information Tech', 'Electronics', 'Mechanical', 'Civil'];
  const statuses = ['Placed', 'In Process', 'Open'];
  const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
  const genders = ['Male', 'Female', 'Other'];

  // Fetch students
  useEffect(() => {
    fetchStudents();
  }, [currentPage, filterDepartment, filterStatus, searchTerm]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        perPage: studentsPerPage,
        search: searchTerm,
        department: filterDepartment,
        status: filterStatus
      };

      const response = await apiService.getStudents(params);
      
      if (response.success) {
        setStudents(response.data.students);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      toast.error('Failed to fetch students');
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  // Open Add Modal
  const openAddModal = () => {
    setModalMode('add');
    setFormData({
      rollNo: '',
      name: '',
      email: '',
      phone: '',
      department: '',
      semester: '',
      cgpa: '',
      status: 'Open',
      company: '',
      package: '',
      skills: '',
      gender: ''
    });
    setShowModal(true);
  };

  // Open Edit Modal
  const openEditModal = (student) => {
    setModalMode('edit');
    setSelectedStudent(student);
    setFormData({
      rollNo: student.rollNo,
      name: student.name,
      email: student.email,
      phone: student.phone || '',
      department: student.department,
      semester: student.semester || '',
      cgpa: student.cgpa?.toString() || '',
      status: student.status,
      company: student.company || '',
      package: student.package || '',
      skills: student.skills || '',
      gender: student.gender || ''
    });
    setShowModal(true);
  };

  // Open View Modal
  const openViewModal = (student) => {
    setSelectedStudent(student);
    setShowViewModal(true);
  };

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.rollNo || !formData.name || !formData.email || !formData.department) {
      toast.error('Please fill all required fields');
      return;
    }

    const loadingToast = toast.loading(modalMode === 'add' ? 'Adding student...' : 'Updating student...');

    try {
      let response;
      
      if (modalMode === 'add') {
        response = await apiService.createStudent(formData);
      } else {
        response = await apiService.updateStudent(selectedStudent.id, formData);
      }

      if (response.success) {
        toast.success(response.message, { id: loadingToast });
        setShowModal(false);
        fetchStudents();
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      toast.error(error.message || 'Operation failed', { id: loadingToast });
    }
  };

  // Handle delete
  const handleDelete = async (student) => {
    if (!window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      return;
    }

    const loadingToast = toast.loading('Deleting student...');

    try {
      const response = await apiService.deleteStudent(student.id);
      
      if (response.success) {
        toast.success(response.message, { id: loadingToast });
        fetchStudents();
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      toast.error(error.message || 'Delete failed', { id: loadingToast });
    }
  };

  // Handle export
  const handleExport = () => {
    toast.success('Exporting data...');
    apiService.exportStudents({
      search: searchTerm,
      department: filterDepartment,
      status: filterStatus
    });
  };

  // Handle email
  const handleEmail = (student) => {
    window.location.href = `mailto:${student.email}`;
    toast.success(`Opening email to ${student.name}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Placed': return 'bg-green-100 text-green-800';
      case 'In Process': return 'bg-yellow-100 text-yellow-800';
      case 'Open': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Calculate stats from current data
  const stats = {
    total: pagination.total || 0,
    placed: students.filter(s => s.status === 'Placed').length,
    inProcess: students.filter(s => s.status === 'In Process').length,
    open: students.filter(s => s.status === 'Open').length
  };

  if (loading && students.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading students...</p>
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
            All Students
          </h1>
          <p className="text-gray-600 mt-1">Manage and track student placement status</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleExport}
            className="px-6 py-2.5 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all flex items-center gap-2"
          >
            <FaDownload />
            Export Data
          </button>
          <button 
            onClick={openAddModal}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
          >
            <FaPlus />
            Add Student
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Students</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaSearch className="text-white text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Placed</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{stats.placed}</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaSearch className="text-white text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">In Process</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.inProcess}</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaSearch className="text-white text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Open</p>
              <p className="text-3xl font-bold text-gray-600 mt-2">{stats.open}</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaSearch className="text-white text-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search by name, roll number, or email..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              />
            </div>
          </div>
          
          <div>
            <select
              value={filterDepartment}
              onChange={(e) => {
                setFilterDepartment(e.target.value);
                setCurrentPage(1);
              }}
              className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            >
              <option value="all">All Status</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          Showing {((currentPage - 1) * studentsPerPage) + 1}-{Math.min(currentPage * studentsPerPage, pagination.total || 0)} of {pagination.total || 0} students
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-up" style={{ animationDelay: '0.5s' }}>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Roll No</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Student</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Department</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">CGPA</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Company</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Package</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((student, index) => (
                <tr
                  key={student.id}
                  className="hover:bg-blue-50 transition-colors animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">{student.rollNo}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">{student.name}</p>
                        <p className="text-xs text-gray-500">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{student.department}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-semibold text-gray-900">{student.cgpa}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(student.status)}`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{student.company || '-'}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-semibold text-green-600">{student.package || '-'}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => openViewModal(student)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all" 
                        title="View Details"
                      >
                        <FaEye />
                      </button>
                      <button 
                        onClick={() => openEditModal(student)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-all" 
                        title="Edit"
                      >
                        <FaEdit />
                      </button>
                      <button 
                        onClick={() => handleEmail(student)}
                        className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-all" 
                        title="Email"
                      >
                        <FaEnvelope />
                      </button>
                      <button 
                        onClick={() => handleDelete(student)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all" 
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Page <span className="font-semibold">{pagination.currentPage}</span> of <span className="font-semibold">{pagination.totalPages}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
              >
                <FaChevronLeft /> Previous
              </button>
              
              <div className="hidden md:flex gap-2">
                {[...Array(Math.min(5, pagination.totalPages || 0))].map((_, i) => {
                  let pageNum;
                  const totalPages = pagination.totalPages || 0;
                  
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        currentPage === pageNum
                          ? 'bg-blue-600 text-white'
                          : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === (pagination.totalPages || 1)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
              >
                Next <FaChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* No Results */}
      {students.length === 0 && !loading && (
        <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
          <p className="text-gray-500 text-lg">No students found matching your filters.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setFilterDepartment('all');
              setFilterStatus('all');
              setCurrentPage(1);
            }}
            className="mt-4 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-2xl font-bold">
                {modalMode === 'add' ? 'Add New Student' : 'Edit Student'}
              </h2>
              <button 
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Roll Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="rollNo"
                    value={formData.rollNo}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="CS001"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="john@bvec.edu"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="+91 98765 43210"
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
                    Semester
                  </label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select Semester</option>
                    {semesters.map(sem => (
                      <option key={sem} value={sem}>{sem}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CGPA
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="cgpa"
                    value={formData.cgpa}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="8.5"
                    min="0"
                    max="10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select Gender</option>
                    {genders.map(g => (
                      <option key={g} value={g}>{g}</option>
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
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="Google"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Package
                  </label>
                  <input
                    type="text"
                    name="package"
                    value={formData.package}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="₹12 LPA"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Skills
                  </label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="Python, Java, React"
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
                  {modalMode === 'add' ? 'Add Student' : 'Update Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {showViewModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-2xl font-bold">Student Details</h2>
              <button 
                onClick={() => setShowViewModal(false)}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4 pb-6 border-b">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  {selectedStudent.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedStudent.name}</h3>
                  <p className="text-gray-600">{selectedStudent.rollNo}</p>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mt-2 ${getStatusColor(selectedStudent.status)}`}>
                    {selectedStudent.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.phone || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Semester</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.semester || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">CGPA</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.cgpa || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Gender</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.gender || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Company</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.company || 'Not Placed'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Package</p>
                  <p className="font-semibold text-green-600">{selectedStudent.package || 'N/A'}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-600">Skills</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.skills || 'N/A'}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowViewModal(false);
                    openEditModal(selectedStudent);
                  }}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <FaEdit /> Edit Student
                </button>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;