import React from 'react';
import { dummyCourses } from '../../assets/assets';

const MyCourses = () => {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-semibold mb-6">My Courses</h1>
      <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-semibold">Course</th>
              <th className="p-4 font-semibold">Price</th>
              <th className="p-4 font-semibold">Enrolled</th>
              <th className="p-4 font-semibold text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {dummyCourses.map((course) => (
              <tr key={course._id} className="border-b hover:bg-gray-50 transition-colors">
                <td className="p-4 flex items-center gap-3">
                  <img src={course.courseThumbnail} alt="" className="w-12 h-12 rounded object-cover" />
                  <span className="font-medium truncate max-w-[200px]">{course.courseTitle}</span>
                </td>
                <td className="p-4">${course.coursePrice}</td>
                <td className="p-4">{course.enrolledStudents.length} Students</td>
                <td className="p-4 text-center">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Live</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyCourses;