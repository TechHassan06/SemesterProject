import { createContext, useEffect, useState } from "react";
import { dummyCourses } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import humanizeDuration from "humanize-duration";

export const AppContext = createContext();

export const AppContextProvider = (props) => {

    const currency = import.meta.env.VITE_CURRENCY || '$';
    const navigate = useNavigate();
    
    const [allCourses, setAllCourses] = useState([]);
    const [isEducator, setIsEducator] = useState(true);
    
    const [enrolledCourses, setEnrolledCourses] = useState(() => {
        const saved = localStorage.getItem('enrolledCourses');
        return saved ? JSON.parse(saved) : [];
    });

    const [completedLectures, setCompletedLectures] = useState(() => {
        const saved = localStorage.getItem('completedLectures');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('enrolledCourses', JSON.stringify(enrolledCourses));
    }, [enrolledCourses]);

    useEffect(() => {
        localStorage.setItem('completedLectures', JSON.stringify(completedLectures));
    }, [completedLectures]);

    const fetchAllCourses = async () => {
        setAllCourses(dummyCourses);
    };

    // --- HELPER FUNCTIONS ---

    const calculateRating = (course) => {
        if (!course.courseRatings || course.courseRatings.length === 0) return 0;
        let totalRating = 0;
        course.courseRatings.forEach(rating => {
            totalRating += rating.rating;
        });
        return (totalRating / course.courseRatings.length).toFixed(1);
    };

    const calculateCourseDuration = (course) => {
        let time = 0;
        course.courseContent?.forEach((chapter) => 
            chapter.chapterContent?.forEach((lecture) => 
                time += lecture.lectureDuration
            )
        );
        return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
    };

    const calculateNoOfLectures = (course) => {
        let totalLectures = 0;
        course.courseContent?.forEach(chapter => {
            if (Array.isArray(chapter.chapterContent)) {
                totalLectures += chapter.chapterContent.length;
            }
        });
        return totalLectures;
    };

    const calculateChapterTime = (chapter) => {
        let time = 0;
        chapter.chapterContent?.forEach((lecture) => time += lecture.lectureDuration);
        return time;
    };

    const toggleLectureCompleted = (lectureId) => {
        setCompletedLectures((prev) =>
            prev.includes(lectureId)
                ? prev.filter((id) => id !== lectureId)
                : [...prev, lectureId]
        );
    };

    useEffect(() => {
        fetchAllCourses();
    }, []);

    const value = {
        currency, 
        allCourses, 
        setAllCourses,
        navigate, 
        isEducator, 
        setIsEducator, 
        enrolledCourses,      
        setEnrolledCourses,   
        completedLectures,    
        setCompletedLectures,
        toggleLectureCompleted, 
        calculateRating,
        calculateCourseDuration, 
        calculateNoOfLectures,
        calculateChapterTime   
    };

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};