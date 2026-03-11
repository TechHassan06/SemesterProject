import React from 'react';
import { dummyDashboardData } from '../../assets/assets'; // Adjust path based on your src structure

const Dashboard = () => {
  // Extracting data from the dummy structure
  const { totalEarnings, totalCourses, enrolledStudentsData } = dummyDashboardData;

  return (

    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-6">Dashboard Overview</h1>
      
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded shadow border-l-4 border-blue-500">
          <p className="text-gray-500 text-sm">Total Earnings</p>
          <h2 className="text-3xl font-bold">${totalEarnings}</h2>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-green-500">
          <p className="text-gray-500 text-sm">Courses Published</p>
          <h2 className="text-3xl font-bold">{totalCourses}</h2>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-purple-500">
          <p className="text-gray-500 text-sm">Total Students</p>
          <h2 className="text-3xl font-bold">{enrolledStudentsData.length}</h2>
        </div>
      </div>

      {/* Recent Enrollments Section */}
      <div className="bg-white rounded shadow">
        <div className="p-4 border-b font-medium">Recent Enrollments</div>
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4">Student</th>
              <th className="p-4">Course</th>
            </tr>
          </thead>
          <tbody>
            {enrolledStudentsData.slice(0, 5).map((item, index) => (
              <tr key={index} className="border-t">
                <td className="p-4 flex items-center gap-2">
                  <img src={item.student.imageUrl} alt="" className="w-8 h-8 rounded-full" />
                  {item.student.name}
                </td>
                <td className="p-4">{item.courseTitle}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;