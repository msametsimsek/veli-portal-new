import { Routes, Route, Navigate } from 'react-router-dom';

// Layout wrappers
import DashboardLayout from '../layouts/DashboardLayout';

// Public pages
import LandingPage from '../pages/public/LandingPage';
import LoginPage from '../pages/public/LoginPage';
import NotFoundPage from '../pages/public/NotFoundPage';
import UnauthorizedPage from '../pages/public/UnauthorizedPage';

// Admin pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import StudentManagement from '../pages/admin/StudentManagement';
import TeacherManagement from '../pages/admin/TeacherManagement';
import SubjectTopicManagement from '../pages/admin/SubjectTopicManagement';
import ExamManagement from '../pages/admin/ExamManagement';
import ExcelImportPage from '../pages/admin/ExcelImportPage';

// Teacher pages
import TeacherDashboard from '../pages/teacher/TeacherDashboard';
import TeacherStudents from '../pages/teacher/TeacherStudents';
import TeacherTopics from '../pages/teacher/TeacherTopics';
import TeacherExcelImportPage from '../pages/teacher/TeacherExcelImportPage';

// Student pages
import StudentDashboard from '../pages/student/StudentDashboard';
import StudentExams from '../pages/student/StudentExams';
import StudentSyllabus from '../pages/student/StudentSyllabus';

// Common pages
import NotesPage from '../pages/common/NotesPage';

// Route guardian
import ProtectedRoute from '../components/common/ProtectedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      
      {/* 1. PUBLIC ROUTES */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* 2. INSTITUTION ADMIN PORTALS */}
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="students" element={<StudentManagement />} />
        <Route path="teachers" element={<TeacherManagement />} />
        <Route path="subjects" element={<SubjectTopicManagement />} />
        <Route path="exams" element={<ExamManagement />} />
        <Route path="excel-import" element={<ExcelImportPage />} />
        <Route path="notes" element={<NotesPage />} />
      </Route>

      {/* 3. TEACHER DASHBOARDS */}
      <Route
        path="/teacher"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<TeacherDashboard />} />
        <Route path="students" element={<TeacherStudents />} />
        <Route path="topics" element={<TeacherTopics />} />
        <Route path="excel-import" element={<TeacherExcelImportPage />} />
        <Route path="notes" element={<NotesPage />} />
      </Route>

      {/* 4. STUDENT & PARENT DEV CARD VIEWS */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<StudentDashboard />} />
        <Route path="exams" element={<StudentExams />} />
        <Route path="syllabus" element={<StudentSyllabus />} />
      </Route>

      {/* 5. FALLBACK NOT FOUND ROUTE */}
      <Route path="*" element={<NotFoundPage />} />

    </Routes>
  );
}
