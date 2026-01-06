// import React, { useState } from 'react';
// import { FaSearch, FaFilter, FaDownload, FaStar } from 'react-icons/fa';

// const Analytics = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedStudent, setSelectedStudent] = useState(null);

//   const students = [
//     {
//       id: 1,
//       name: 'Arjuns Boda',
//       photo: 'AB',
//       simulationScore: 64.4,
//       topSkill: 'Abstraction',
//       employability: 5.9,
//       batchAvgSkillset: 68,
//       skills: { abstraction: 90, matchAvg: 70, skillset: 68, creativity: 75, industry: 65, batch: 68 }
//     },
//     {
//       id: 2,
//       name: 'Diana Dsai',
//       photo: 'DD',
//       simulationScore: 81.8,
//       topSkill: 'IVA Reception',
//       employability: 6.8,
//       batchAvgSkillset: 85,
//       skills: { abstraction: 85, matchAvg: 82, skillset: 85, creativity: 88, industry: 80, batch: 85 }
//     },
//     {
//       id: 3,
//       name: 'Devi Nbulam',
//       photo: 'DN',
//       simulationScore: 56.6,
//       topSkill: 'Creativity',
//       employability: 6.8,
//       batchAvgSkillset: 72,
//       skills: { abstraction: 72, matchAvg: 68, skillset: 72, creativity: 80, industry: 70, batch: 72 }
//     },
//     {
//       id: 4,
//       name: 'Jason Vaughn',
//       photo: 'JV',
//       simulationScore: 83.2,
//       topSkill: 'Design',
//       employability: 7.2,
//       batchAvgSkillset: 88,
//       skills: { abstraction: 88, matchAvg: 85, skillset: 88, creativity: 90, industry: 86, batch: 88 }
//     },
//     {
//       id: 5,
//       name: 'Steven Al-wad',
//       photo: 'SA',
//       simulationScore: 58.5,
//       topSkill: 'Drive-Rebound',
//       employability: 6.2,
//       batchAvgSkillset: 75,
//       skills: { abstraction: 75, matchAvg: 70, skillset: 75, creativity: 78, industry: 72, batch: 75 }
//     },
//     {
//       id: 6,
//       name: 'Wandita Malai',
//       photo: 'WM',
//       simulationScore: 71.6,
//       topSkill: 'Simulation',
//       employability: 6.5,
//       batchAvgSkillset: 80,
//       skills: { abstraction: 80, matchAvg: 78, skillset: 80, creativity: 82, industry: 76, batch: 80 }
//     },
//     {
//       id: 7,
//       name: 'David Gonzalo',
//       photo: 'DG',
//       simulationScore: 68.6,
//       topSkill: 'UI-Develop',
//       employability: 7.5,
//       batchAvgSkillset: 78,
//       skills: { abstraction: 78, matchAvg: 75, skillset: 78, creativity: 80, industry: 76, batch: 78 }
//     },
//     {
//       id: 8,
//       name: 'Rene Gomez',
//       photo: 'RG',
//       simulationScore: 83.9,
//       topSkill: 'Strategy',
//       employability: 8.5,
//       batchAvgSkillset: 90,
//       skills: { abstraction: 90, matchAvg: 88, skillset: 90, creativity: 92, industry: 88, batch: 90 }
//     },
//   ];

//   const filteredStudents = students.filter(student =>
//     student.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const RadarChart = ({ data, student }) => {
//     const skills = ['Skill-Section', 'Match Avg Skillset', 'Best Skillset', 'Creativity Skillset', 'Industry (Batch-Section)', 'Batch Avg Skillset'];
//     const values = [
//       data.abstraction,
//       data.matchAvg,
//       data.skillset,
//       data.creativity,
//       data.industry,
//       data.batch
//     ];

//     const maxValue = 100;
//     const centerX = 150;
//     const centerY = 150;
//     const radius = 100;
//     const angleStep = (Math.PI * 2) / skills.length;

//     const points = values.map((value, index) => {
//       const angle = angleStep * index - Math.PI / 2;
//       const distance = (value / maxValue) * radius;
//       const x = centerX + distance * Math.cos(angle);
//       const y = centerY + distance * Math.sin(angle);
//       return `${x},${y}`;
//     }).join(' ');

//     const comparisonPoints = values.map((value, index) => {
//       const angle = angleStep * index - Math.PI / 2;
//       const distance = (data.batch / maxValue) * radius;
//       const x = centerX + distance * Math.cos(angle);
//       const y = centerY + distance * Math.sin(angle);
//       return `${x},${y}`;
//     }).join(' ');

//     return (
//       <div className="relative">
//         <svg width="300" height="300" className="mx-auto">
//           {[20, 40, 60, 80, 100].map((percent) => (
//             <circle
//               key={percent}
//               cx={centerX}
//               cy={centerY}
//               r={(percent / 100) * radius}
//               fill="none"
//               stroke="#e5e7eb"
//               strokeWidth="1"
//             />
//           ))}

//           {skills.map((_, index) => {
//             const angle = angleStep * index - Math.PI / 2;
//             const x = centerX + radius * Math.cos(angle);
//             const y = centerY + radius * Math.sin(angle);
//             return (
//               <line
//                 key={index}
//                 x1={centerX}
//                 y1={centerY}
//                 x2={x}
//                 y2={y}
//                 stroke="#e5e7eb"
//                 strokeWidth="1"
//               />
//             );
//           })}

//           <polygon
//             points={comparisonPoints}
//             fill="rgba(245, 158, 11, 0.2)"
//             stroke="#f59e0b"
//             strokeWidth="2"
//           />

//           <polygon
//             points={points}
//             fill="rgba(59, 130, 246, 0.3)"
//             stroke="#3b82f6"
//             strokeWidth="2"
//             className="animate-scale-in"
//           />

//           {values.map((value, index) => {
//             const angle = angleStep * index - Math.PI / 2;
//             const distance = (value / maxValue) * radius;
//             const x = centerX + distance * Math.cos(angle);
//             const y = centerY + distance * Math.sin(angle);
//             return (
//               <circle
//                 key={index}
//                 cx={x}
//                 cy={y}
//                 r="4"
//                 fill="#3b82f6"
//                 className="animate-scale-in"
//                 style={{ animationDelay: `${index * 0.1}s` }}
//               />
//             );
//           })}

//           {skills.map((skill, index) => {
//             const angle = angleStep * index - Math.PI / 2;
//             const labelDistance = radius + 40;
//             const x = centerX + labelDistance * Math.cos(angle);
//             const y = centerY + labelDistance * Math.sin(angle);
//             return (
//               <text
//                 key={index}
//                 x={x}
//                 y={y}
//                 textAnchor="middle"
//                 className="text-xs fill-gray-600"
//                 style={{ fontSize: '9px' }}
//               >
//                 {skill.substring(0, 12)}
//               </text>
//             );
//           })}
//         </svg>

//         <div className="flex justify-center gap-6 mt-4">
//           <div className="flex items-center">
//             <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
//             <span className="text-sm text-gray-700">Batch Avg Skillset</span>
//           </div>
//           <div className="flex items-center">
//             <div className="w-4 h-4 bg-orange-500 rounded mr-2"></div>
//             <span className="text-sm text-gray-700">Industry Demand (Batch-Section)</span>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="space-y-6 animate-fade-in">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//             Student Skill Analytics
//           </h1>
//           <p className="text-gray-600 mt-1">Comprehensive skill assessment and analysis</p>
//         </div>
//         <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2">
//           <FaDownload />
//           Export Report
//         </button>
//       </div>

//       {/* Search and Filters */}
//       <div className="bg-white rounded-2xl p-6 shadow-lg">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//               <FaSearch className="text-gray-400" />
//             </div>
//             <input
//               type="text"
//               placeholder="Search students..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
//             />
//           </div>

//           <div className="relative">
//             <select className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none appearance-none">
//               <option>Sort by: Skill</option>
//               <option>Sort by: Name</option>
//               <option>Sort by: Score</option>
//             </select>
//           </div>

//           <div className="relative">
//             <input
//               type="text"
//               placeholder="Filter applications..."
//               className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Main Content Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Student Table */}
//         <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-right">
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Name</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Simulation Score</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Top Skill Badge</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Employability Score</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Batch Avg</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {filteredStudents.map((student, index) => (
//                   <tr
//                     key={student.id}
//                     onClick={() => setSelectedStudent(student)}
//                     className="hover:bg-blue-50 cursor-pointer transition-colors animate-slide-up"
//                     style={{ animationDelay: `${index * 0.05}s` }}
//                   >
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
//                           {student.photo}
//                         </div>
//                         <div className="ml-3">
//                           <p className="text-sm font-medium text-gray-900">{student.name}</p>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="text-sm font-semibold text-gray-900">{student.simulationScore}</span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
//                         {student.topSkill}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-green-100 text-green-800">
//                           {student.employability}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="text-sm text-gray-700">{student.batchAvgSkillset}</span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Radar Chart */}
//         <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-left">
//           <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
//             {selectedStudent ? selectedStudent.name : 'Select a Student'}
//           </h2>

//           {selectedStudent ? (
//             <div className="space-y-4">
//               <RadarChart data={selectedStudent.skills} student={selectedStudent} />

//               <div className="pt-4 border-t border-gray-200">
//                 <div className="grid grid-cols-2 gap-3 text-sm">
//                   <div>
//                     <p className="text-gray-600">Simulation Score</p>
//                     <p className="font-semibold text-gray-900">{selectedStudent.simulationScore}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-600">Employability</p>
//                     <p className="font-semibold text-green-600">{selectedStudent.employability}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <div className="flex items-center justify-center h-64 text-gray-400">
//               <p>Click on a student to view their skill analysis</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Analytics;


















import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaDownload, FaStar } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import apiService from '../../services/api';

const Analytics = () => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('score'); // 'score', 'name', 'skill'
  const [filterApplication, setFilterApplication] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Fetch analytics data
  useEffect(() => {
    fetchAnalytics();
  }, []);

  // Apply filters and sorting
  useEffect(() => {
    applyFiltersAndSort();
  }, [students, searchTerm, sortBy, filterApplication]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await apiService.getAnalytics();

      if (response.success) {
        setStudents(response.data.students);
        setFilteredStudents(response.data.students);

        // Auto-select first student
        if (response.data.students.length > 0) {
          setSelectedStudent(response.data.students[0]);
        }
      }
    } catch (error) {
      toast.error('Failed to fetch analytics data');
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFiltersAndSort = () => {
    let result = [...students];

    // Search filter
    if (searchTerm) {
      result = result.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Application filter
    if (filterApplication) {
      result = result.filter(student =>
        student.topSkill.toLowerCase().includes(filterApplication.toLowerCase()) ||
        student.department.toLowerCase().includes(filterApplication.toLowerCase()) ||
        student.status.toLowerCase().includes(filterApplication.toLowerCase())
      );
    }

    // Sorting
    switch (sortBy) {
      case 'score':
        result.sort((a, b) => b.simulationScore - a.simulationScore);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'skill':
        result.sort((a, b) => b.employabilityScore - a.employabilityScore);
        break;
      case 'employability':
        result.sort((a, b) => b.employabilityScore - a.employabilityScore);
        break;
      default:
        break;
    }

    setFilteredStudents(result);
  };

  const handleExportReport = () => {
    toast.loading('Generating report...');

    setTimeout(() => {
      // Create CSV content
      const headers = ['Name', 'Roll No', 'Department', 'Simulation Score', 'Top Skill', 'Employability Score', 'Batch Avg', 'CGPA', 'Status'];
      const csvContent = [
        headers.join(','),
        ...filteredStudents.map(student => [
          student.name,
          student.rollNo,
          student.department,
          student.simulationScore,
          student.topSkill,
          student.employabilityScore,
          student.batchAvgSkillset,
          student.cgpa,
          student.status
        ].join(','))
      ].join('\n');

      // Create download link
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `analytics_report_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.dismiss();
      toast.success('Report exported successfully!');
    }, 1000);
  };

  const RadarChart = ({ data }) => {
    const skillsConfig = [
      { key: 'abstraction', label: 'Technical' },
      { key: 'matchAvg', label: 'Problem Solving' },
      { key: 'skillset', label: 'Overall Skills' },
      { key: 'creativity', label: 'Creativity' },
      { key: 'industry', label: 'Industry Knowledge' },
      { key: 'batch', label: 'Batch Average' }
    ];

    const values = skillsConfig.map(s => data[s.key]);

    const maxValue = 100;
    const centerX = 170;
    const centerY = 170;
    const radius = 90;
    const angleStep = (Math.PI * 2) / skillsConfig.length;

    const buildPolygon = (vals) =>
      vals
        .map((value, index) => {
          const angle = angleStep * index - Math.PI / 2;
          const distance = (value / maxValue) * radius;
          const x = centerX + distance * Math.cos(angle);
          const y = centerY + distance * Math.sin(angle);
          return `${x},${y}`;
        })
        .join(' ');

    const studentPoints = buildPolygon(values);
    const batchPoints = buildPolygon(
      skillsConfig.map(() => data.batch)
    );

    const wrapLabel = (text, maxChars = 12) => {
      const words = text.split(' ');
      const lines = [];
      let current = '';

      words.forEach(word => {
        if ((current + word).length <= maxChars) {
          current += (current ? ' ' : '') + word;
        } else {
          lines.push(current);
          current = word;
        }
      });

      if (current) lines.push(current);
      return lines;
    };


    return (
      <div className="relative">
        {/* <svg width="340" height="380" className="mx-auto overflow-visible"> */}
        <svg
          width="340"
          height="360"
          viewBox="0 0 340 360"
          className="mx-auto overflow-hidden"
        >

          {/* Background circles */}
          {[20, 40, 60, 80, 100].map(level => (
            <circle
              key={level}
              cx={centerX}
              cy={centerY}
              r={(level / 100) * radius}
              fill="none"
              stroke="#e5e7eb"
            />
          ))}

          {/* Axis lines */}
          {skillsConfig.map((_, i) => {
            const angle = angleStep * i - Math.PI / 2;
            return (
              <line
                key={i}
                x1={centerX}
                y1={centerY}
                x2={centerX + radius * Math.cos(angle)}
                y2={centerY + radius * Math.sin(angle)}
                stroke="#e5e7eb"
              />
            );
          })}

          {/* Batch Average */}
          <polygon
            points={batchPoints}
            fill="rgba(245, 158, 11, 0.2)"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="5,5"
            className="radar-animate"
          />

          {/* Student Skills */}
          <polygon
            points={studentPoints}
            fill="rgba(59, 130, 246, 0.35)"
            stroke="#3b82f6"
            strokeWidth="3"
            className="radar-animate"
          />

          {/* Data points + values */}
          {values.map((value, i) => {
            const angle = angleStep * i - Math.PI / 2;
            const distance = (value / maxValue) * radius;
            const x = centerX + distance * Math.cos(angle);
            const y = centerY + distance * Math.sin(angle);

            return (
              <g key={i}>
                {/* <circle cx={x} cy={y} r="5" fill="#3b82f6" /> */}
                <circle
                  cx={x}
                  cy={y}
                  r="5"
                  fill="#3b82f6"
                  className="point-animate"
                  style={{ animationDelay: `${i * 0.08}s` }}
                />

                {/* <text
                  x={x}
                  y={y - 10}
                  textAnchor="middle"
                  className="text-xs font-semibold fill-blue-600"
                >
                  {value}
                </text> */}
                <rect
                  x={x - 10}
                  y={y - 22}
                  rx="4"
                  ry="4"
                  width="20"
                  height="16"
                  fill="white"
                />
                <text
                  x={x}
                  y={y - 10}
                  textAnchor="middle"
                  className="text-xs font-bold fill-blue-600"
                >
                  {value}
                </text>
              </g>
            );
          })}

          {/* Labels */}
          {/* {skillsConfig.map((skill, i) => {
            const angle = angleStep * i - Math.PI / 2;
            const labelDistance = radius + 65;
            const x = centerX + labelDistance * Math.cos(angle);
            const y = centerY + labelDistance * Math.sin(angle);

            return (
              <text
                key={i}
                x={x}
                y={y}
                textAnchor={
                  Math.abs(Math.cos(angle)) < 0.1
                    ? 'middle'
                    : Math.cos(angle) > 0
                      ? 'start'
                      : 'end'
                }
                dominantBaseline="middle"
                className="text-xs font-semibold fill-gray-700"
              >
                {skill.label}
              </text>

            );
          })} */}

          {/* Labels */}
          {skillsConfig.map((skill, i) => {
            const angle = angleStep * i - Math.PI / 2;
            const labelDistance = radius + 55;
            const x = centerX + labelDistance * Math.cos(angle);
            const y = centerY + labelDistance * Math.sin(angle);

            const lines = wrapLabel(skill.label);

            return (
              <text
                key={i}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-semibold fill-gray-700"
              >
                {lines.map((line, idx) => (
                  <tspan
                    key={idx}
                    x={x}
                    dy={idx === 0 ? 0 : 12}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
            );
          })}

        </svg>

        {/* Legend */}
        <div className="flex justify-center gap-6 mt-3 text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-500 rounded mr-2" />
            Student Skills
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 border-2 border-orange-500 border-dashed mr-2" />
            Batch Average
          </div>
        </div>
      </div>
    );
  };


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading analytics...</p>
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
            Student Skill Analytics
          </h1>
          <p className="text-gray-600 mt-1">Comprehensive skill assessment and analysis</p>
        </div>
        <button
          onClick={handleExportReport}
          className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
        >
          <FaDownload />
          Export Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Students</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{students.length}</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaStar className="text-white text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Avg Simulation</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {students.length > 0 ? (students.reduce((sum, s) => sum + s.simulationScore, 0) / students.length).toFixed(1) : 0}
              </p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaStar className="text-white text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Avg Employability</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">
                {students.length > 0 ? (students.reduce((sum, s) => sum + s.employabilityScore, 0) / students.length).toFixed(1) : 0}
              </p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaStar className="text-white text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Highest Score</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">
                {students.length > 0 ? Math.max(...students.map(s => s.simulationScore)).toFixed(1) : 0}
              </p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
              <FaStar className="text-white text-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search students by name, roll no, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none appearance-none bg-white"
            >
              <option value="score">Sort by: Simulation Score</option>
              <option value="name">Sort by: Name (A-Z)</option>
              <option value="skill">Sort by: Top Skill</option>
              <option value="employability">Sort by: Employability</option>
            </select>
          </div>

          {/* Filter Applications */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaFilter className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Filter by skill, department, status..."
              value={filterApplication}
              onChange={(e) => setFilterApplication(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
          </div>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Simulation Score</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Top Skill Badge</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Employability</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Batch Avg</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student, index) => (
                    <tr
                      key={student.id}
                      onClick={() => setSelectedStudent(student)}
                      className={`hover:bg-blue-50 cursor-pointer transition-colors animate-slide-up ${selectedStudent?.id === student.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''
                        }`}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            {student.photo}
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">{student.name}</p>
                            <p className="text-xs text-gray-500">{student.department}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-semibold text-gray-900">{student.simulationScore}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {student.topSkill}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-green-100 text-green-800">
                            {student.employabilityScore}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-700">{student.batchAvgSkillset}</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <p className="text-gray-500">No students found matching your filters</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
            {selectedStudent ? selectedStudent.name : 'Select a Student'}
          </h2>

          {selectedStudent ? (
            <div className="space-y-4">
              <RadarChart data={selectedStudent.skills} student={selectedStudent} />

              {/* Student details */}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-gray-600 text-xs">Simulation Score</p>
                    <p className="font-bold text-blue-600 text-lg">{selectedStudent.simulationScore}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-gray-600 text-xs">Employability</p>
                    <p className="font-bold text-green-600 text-lg">{selectedStudent.employabilityScore}</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-600 text-xs">Top Skill</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.topSkill}</p>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-600 text-xs">CGPA</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.cgpa}</p>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-600 text-xs">Status</p>
                  <p className="font-semibold text-gray-900">{selectedStudent.status}</p>
                </div>

                {/* Skill breakdown */}
                <div className="pt-3 border-t">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Skill Breakdown:</p>
                  <div className="space-y-2">
                    {Object.entries({
                      'Technical Skills': selectedStudent.skills.abstraction,
                      'Problem Solving': selectedStudent.skills.matchAvg,
                      'Overall Skills': selectedStudent.skills.skillset,
                      'Creativity': selectedStudent.skills.creativity,
                      'Industry Knowledge': selectedStudent.skills.industry
                    }).map(([skill, value]) => (
                      <div key={skill}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-600">{skill}</span>
                          <span className="font-semibold text-gray-900">{value}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${value}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-96 text-gray-400">
              <div className="text-center">
                <FaStar className="text-6xl mx-auto mb-4 opacity-20" />
                <p>Click on a student to view their skill analysis</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;