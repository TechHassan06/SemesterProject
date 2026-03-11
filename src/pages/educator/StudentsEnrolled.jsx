import React from 'react';
import { dummyDashboardData } from '../../assets/assets';

const StudentsEnrolled = () => {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-semibold mb-6">Enrolled Students</h1>
      <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-semibold">Student Name</th>
              <th className="p-4 font-semibold">Course Title</th>
              <th className="p-4 font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {dummyDashboardData.enrolledStudentsData.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="p-4 flex items-center gap-3">
                  <img src={item.student.imageUrl} alt="" className="w-9 h-9 rounded-full" />
                  <p className="font-medium">{item.student.name}</p>
                </td>
                <td className="p-4 text-gray-600">{item.courseTitle}</td>
                <td className="p-4 text-gray-500 text-sm">
                  {new Date(item.purchaseDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentsEnrolled;