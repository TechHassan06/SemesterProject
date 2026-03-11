import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { assets } from '../../assets/assets';
import Navbar from '../../components/student/Navbar';
import Footer from '../../components/student/Footer';
import Loading from '../../components/student/Loading';
import Rating from '../../components/student/Rating'; // Import the new component

const Player = () => {
  const { courseId } = useParams();
  const { enrolledCourses, calculateChapterTime, allCourses, completedLectures, toggleLectureCompleted } = useContext(AppContext);
  
  const [courseData, setCourseData] = useState(null);
  const [openSections, setOpenSections] = useState({});
  const [playerData, setPlayerData] = useState(null);
  
  // Rating State
  const [rating, setRating] = useState(0);

  const getCourseData = () => {
    let course = enrolledCourses.find(c => c._id === courseId);
    if (!course) {
      course = allCourses.find(c => c._id === courseId);
    }

    if (course) {
      setCourseData(course);
      setOpenSections({ 0: true });
      if (course.courseContent[0]?.chapterContent[0]) {
        setPlayerData(course.courseContent[0].chapterContent[0]);
      }
    }
  };

  const toggleSection = (index) => {
    setOpenSections((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  useEffect(() => {
    if (allCourses.length > 0) {
      getCourseData();
    }
  }, [enrolledCourses, allCourses, courseId]);

  if (!courseData) return <Loading />;

  return (
    <>

      <div className="p-4 sm:p-10 flex flex-col lg:flex-row gap-8">
        
        {/* LEFT COLUMN: 50% Width */}
        <div className="w-full lg:w-1/2 text-gray-800">
          <h2 className="text-xl font-semibold mb-6">Course Structure</h2>
          {courseData.courseContent.map((chapter, index) => (
            <div key={index} className="border border-gray-300 bg-white mb-2 rounded shadow-sm">
              <div
                className="flex items-center justify-between px-4 py-3 cursor-pointer bg-gray-50 hover:bg-gray-100"
                onClick={() => toggleSection(index)}
              >
                <div className="flex items-center gap-2">
                  <img
                    src={assets.down_arrow_icon}
                    alt=""
                    className={`w-3 transition-transform duration-300 ${openSections[index] ? 'rotate-180' : ''}`}
                  />
                  <p className="font-medium text-sm md:text-base">{chapter.chapterTitle}</p>
                </div>
                <p className="text-xs md:text-sm text-gray-600">
                  {chapter.chapterContent.length} lectures - {calculateChapterTime(chapter)} min
                </p>
              </div>

              <div className={`overflow-hidden transition-all duration-300 ${openSections[index] ? 'max-h-[1000px]' : 'max-h-0'}`}>
                <div className="px-4 py-1 border-t border-gray-300 bg-white">
                  {chapter.chapterContent.map((lecture, i) => (
                    <div
                      key={i}
                      onClick={() => setPlayerData(lecture)}
                      className={`flex items-center justify-between py-3 px-2 cursor-pointer hover:bg-blue-50 rounded transition-colors ${playerData?.lectureId === lecture.lectureId ? 'bg-blue-50 text-blue-700' : ''}`}
                    >
                      <div className="flex items-center gap-2">
                        <img 
                          src={completedLectures?.includes(lecture.lectureId) ? assets.blue_tick_icon : assets.play_icon} 
                          alt="" 
                          className="w-4 h-4" 
                        />
                        <p className="text-sm">{lecture.lectureTitle}</p>
                      </div>
                      <p className="text-blue-600 text-xs font-medium">Watch {lecture.lectureDuration} minutes</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* UPDATED RATING SECTION USING THE RATING COMPONENT */}
          <div className="mt-10 p-6 bg-gray-50 rounded-xl border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Rate this Course:</h3>
              
              <Rating initialRating={rating} onRate={(val) => setRating(val)} />
              
              {rating > 0 && (
                <p className="text-sm text-green-600 mt-3 font-medium animate-pulse">
                  Thank you for rating {rating} stars!
                </p>
              )}
          </div>
        </div>

        {/* RIGHT COLUMN: 50% Width - Video Player */}
        <div className="w-full lg:w-1/2">
          {playerData ? (
            <div className="lg:sticky lg:top-24">
              <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-300 bg-black">
                <iframe
                  key={playerData.lectureId}
                  className="w-full aspect-video"
                  src={`https://www.youtube.com/embed/${playerData.lectureUrl.split('/').pop()}?rel=0&autoplay=1`}
                  title="Course Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              
              <div className="mt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900">
                      {playerData.lectureTitle}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1 italic">
                      Current Lesson: {playerData.lectureTitle}
                    </p>
                  </div>
                  
                  <button 
                    onClick={() => toggleLectureCompleted(playerData.lectureId)}
                    className={`px-5 py-2 rounded-full text-sm font-bold border transition-all shadow-sm ${
                      completedLectures?.includes(playerData.lectureId) 
                      ? 'bg-green-100 border-green-500 text-green-700' 
                      : 'bg-white border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
                    }`}
                  >
                    {completedLectures?.includes(playerData.lectureId) ? '✓ Completed' : 'Mark Complete'}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="aspect-video bg-gray-100 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300">
              <p className="text-gray-400">Select a lecture from the sidebar to start</p>
            </div>
          )}
        </div>

      </div>
  
    </>
  );
};

export default Player;