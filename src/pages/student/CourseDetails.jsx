import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { assets } from '../../assets/assets';
import Loading from '../../components/student/Loading.jsx';


const CourseDetails = () => {
  const { id } = useParams();
  
  // Pulling enrollment states and navigate from context
  const { 
    allCourses, 
    calculateRating, 
    calculateChapterTime, 
    enrolledCourses, 
    setEnrolledCourses, 
    navigate 
  } = useContext(AppContext);
  
  const [courseData, setCourseData] = useState(null);
  const [playerData, setPlayerData] = useState(null);

  const fetchCourseData = async () => {
    const findCourse = allCourses.find(course => course._id === id);
    setCourseData(findCourse);
  };

  useEffect(() => {
    fetchCourseData();
  }, [allCourses]);

  // Function to handle adding the course to the student's list
  const handleEnroll = () => {
    // Check if the course is already in the enrolledCourses array
    const isEnrolled = enrolledCourses.some(item => item._id === courseData._id);

    if (!isEnrolled) {
      // Add the current course to the global enrollment state
      setEnrolledCourses([...enrolledCourses, courseData]);
      alert("Enrolled Successfully!");
      navigate('/my-enrollments');
    } else {
      alert("You are already enrolled in this course.");
      navigate('/my-enrollments');
    }
  };

  const handlePreview = (lecture) => {
    if (lecture.isPreviewFree && lecture?.lectureUrl) {
      setPlayerData({
        videoId: lecture.lectureUrl.split('/').pop()
      });
    }
  };

  if (!courseData) return <Loading />;

  return (
    <>
   
      <div className="flex flex-col md:flex-row gap-10 relative items-start justify-between md:px-36 px-8 md:pt-30 pt-20 text-left">
        
        {/* Left Column: Course Info */}
        <div className="max-w-xl z-10">
          <h1 className="md:text-course-deatils-heading-large text-course-deatils-heading-small font-semibold text-gray-800">
            {courseData.courseTitle}
          </h1>
          <p 
            className="pt-4 md:text-base text-sm" 
            dangerouslySetInnerHTML={{ __html: courseData.courseDescription.slice(0, 200) }}
          ></p>

          <div className="flex items-center space-x-2 pt-3 pb-1 text-sm">
            <p>{calculateRating(courseData)}</p>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={assets.star} alt="" className="w-3.5 h-3.5" />
              ))}
            </div>
            <p className="text-blue-600">({courseData.courseRatings.length} reviews)</p>
            <p>{courseData.enrolledStudents.length} students</p>
          </div>

          <p className="text-sm">Course by <span className="text-blue-600 underline">GreatStack</span></p>

          <div className="pt-8 text-gray-800">
            <h2 className="text-xl font-semibold">Course Structure</h2>
            <div className="pt-5">
              {courseData.courseContent.map((chapter, index) => (
                <div key={index} className="border border-gray-300 bg-white mb-2 rounded">
                  <div className="flex items-center justify-between px-4 py-3 cursor-pointer select-none">
                    <div className="flex items-center gap-2">
                      <img src={assets.down_arrow_icon} alt="arrow" className="w-3" />
                      <p className="font-medium md:text-base text-sm">{chapter.chapterTitle}</p>
                    </div>
                    <p className="text-sm md:text-base">{chapter.chapterContent.length} lectures - {calculateChapterTime(chapter)} min</p>
                  </div>

                  <div className="px-10 py-1 border-t border-gray-300">
                    {chapter.chapterContent.map((lecture, i) => (
                      <div key={i} className="flex justify-between items-center py-2">
                        <div className="flex items-center gap-2">
                          <img src={assets.play_icon} alt="play icon" className="w-4" />
                          <p className="text-sm md:text-base">{lecture.lectureTitle}</p>
                        </div>
                        <div className="flex gap-2">
                          {lecture.isPreviewFree && (
                            <p 
                              onClick={() => handlePreview(lecture)} 
                              className="text-blue-500 cursor-pointer"
                            >
                              Preview
                            </p>
                          )}
                          <p>{lecture.lectureDuration} min</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Card */}
        <div className="max-w-course-card z-10 shadow-custom-card rounded-t md:rounded-none overflow-hidden bg-white min-w-[300px] sm:min-w-[420px]">
          <img src={courseData.courseThumbnail} alt="" />
          <div className="p-5">
            <div className="flex items-center gap-2">
              <img className="w-3.5" src={assets.time_left_clock_icon} alt="clock icon" />
              <p className="text-red-500"><span className="font-medium">5 days</span> left at this price!</p>
            </div>
            <div className="flex gap-3 items-center pt-2">
              <p className="text-gray-800 md:text-4xl text-2xl font-semibold">
                ${(courseData.coursePrice - (courseData.discount * courseData.coursePrice) / 100).toFixed(2)}
              </p>
              <p className="md:text-lg text-gray-500 line-through">${courseData.coursePrice}</p>
              <p className="md:text-lg text-gray-500">{courseData.discount}% off</p>
            </div>
            
            {/* UPDATED: Functional Enroll Button */}
            <button 
              onClick={handleEnroll}
              className="w-full bg-blue-600 text-white py-3.5 rounded mt-4 font-medium"
            >
              {enrolledCourses.some(item => item._id === courseData._id) ? 'Already Enrolled' : 'Enroll Now'}
            </button>
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      {playerData && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full relative">
            <iframe
              className="w-full aspect-video rounded-t-lg"
              src={`https://www.youtube.com/embed/${playerData.videoId}`}
              title="YouTube video player"
              frameBorder="0"
              allowFullScreen
            ></iframe>
            <div className="p-4 flex justify-end">
                <button 
                  onClick={() => setPlayerData(null)} 
                  className="bg-blue-600 text-white px-6 py-2 rounded font-medium"
                >
                    Close
                </button>
            </div>
          </div>
        </div>
      )}

    </>
  );
};

export default CourseDetails;