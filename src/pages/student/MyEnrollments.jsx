import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { assets } from '../../assets/assets';


const MyEnrollments = () => {
  const { enrolledCourses, calculateCourseDuration, completedLectures, navigate } = useContext(AppContext);

  return (
    <>
      <div className="md:px-36 px-8 pt-10">
        <h1 className="text-2xl font-semibold">My Enrollments</h1>
        <table className="md:table-fixed w-full overflow-hidden border-b border-gray-500/20 mt-10">
          <thead className="text-gray-900 border-b border-gray-500/20 text-sm text-left max-sm:hidden">
            <tr>
              <th className="px-4 py-3 font-semibold truncate">Course</th>
              <th className="px-4 py-3 font-semibold truncate">Duration</th>
              <th className="px-4 py-3 font-semibold truncate">Completed</th>
              <th className="px-4 py-3 font-semibold truncate">Status</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {enrolledCourses.map((item, index) => {
              // Calculate how many lectures are finished for THIS specific course
              let totalLectures = 0;
              let finishedLectures = 0;

              item.courseContent.forEach(chapter => {
                chapter.chapterContent.forEach(lecture => {
                  totalLectures++;
                  if (completedLectures.includes(lecture.lectureId)) {
                    finishedLectures++;
                  }
                });
              });

              return (
                <tr key={index} className="border-b border-gray-500/20">
                  <td className="md:px-4 py-3 flex items-center space-x-3">
                    <img src={item.courseThumbnail} alt="" className="w-14 sm:w-24 md:w-28 rounded" />
                    <div className="flex-1">
                      <p className="text-sm md:text-base font-medium">{item.courseTitle}</p>
                      {/* Progress Bar for Mobile */}
                      <div className="md:hidden mt-1 h-1 w-24 bg-gray-200 rounded-full">
                        <div 
                          className="bg-blue-500 h-full transition-all" 
                          style={{ width: `${(finishedLectures / totalLectures) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 max-sm:hidden">
                    {calculateCourseDuration(item)}
                  </td>
                  <td className="px-4 py-3 max-sm:hidden">
                    {finishedLectures} / {totalLectures} Lectures
                    <div className="mt-1 h-1.5 w-24 bg-gray-200 rounded-full">
                        <div 
                          className="bg-blue-500 h-full transition-all" 
                          style={{ width: `${(finishedLectures / totalLectures) * 100}%` }}
                        ></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right md:text-left">
                    <button 
                      onClick={() => navigate(`/player/${item._id}`)}
                      className="px-3 sm:px-5 py-1.5 sm:py-2 bg-blue-600 text-white rounded font-medium text-xs sm:text-sm"
                    >
                      {finishedLectures === totalLectures ? 'Completed' : 'On Going'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default MyEnrollments;