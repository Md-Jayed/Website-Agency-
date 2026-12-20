import { Navigate, Route, Routes } from 'react-router-dom';
import { CoachingAdmission } from './pages/CoachingAdmission';
import { CoachingCourses } from './pages/CoachingCourses';
import { CoachingHome } from './pages/CoachingHome';
import { CoachingTeachers } from './pages/CoachingTeachers';

export function CoachingApp() {
  return (
    <Routes>
      <Route index element={<CoachingHome />} />
      <Route path="courses" element={<CoachingCourses />} />
      <Route path="teachers" element={<CoachingTeachers />} />
      <Route path="admission" element={<CoachingAdmission />} />
      <Route path="*" element={<Navigate to="/demo/coaching" replace />} />
    </Routes>
  );
}
