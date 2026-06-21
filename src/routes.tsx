import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

// Layouts
import Rootlayout from "./Pages/root";
import AdminLayout from "./Pages/admin/layout/AdminLayout";
import UserLayout from "./Pages/user/layout/UserLayout";

// Public Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Courses from "./Pages/Courses";
import Contact from "./Pages/Contact";
import Faq from "./Pages/Faq";
import Teachers from "./Pages/Teachers";
import AllCourses from "./Pages/AllCourses";
import AllTeachers from "./Pages/AllTeachers";
import CourseDetail from "./Pages/CourseDetail";
import TeacherDetail from "./Pages/TeacherDetail";

// Auth Pages
import Login from "./Pages/Login";
import Register from "./Pages/Register";

// Admin Pages
import DashboardHome from "./Pages/admin/dashboard/DashboardHome";
import CoursesList from "./Pages/admin/courses/CoursesList";
import TeachersList from "./Pages/admin/teachers/TeachersList";
import UsersList from "./Pages/admin/users/UsersList";
import CategoriesList from "./Pages/admin/categories/CategoriesList";

// User Pages
import UserDashboardHome from "./Pages/user/dashboard/DashboardHome";
import MyCourses from "./Pages/user/courses/MyCourses";
import Profile from "./Pages/user/profile/Profile";

const appRoutes = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* ================= PUBLIC ================= */}
      <Route path="/" element={<Rootlayout />}>
        <Route index element={<Home />} />

        <Route path="about-us" element={<About />} />
        <Route path="courses" element={<Courses />} />
        <Route path="all-courses" element={<AllCourses />} />

        <Route path="teachers" element={<Teachers />} />
        <Route path="all-teachers" element={<AllTeachers />} />

        <Route path="course/:id" element={<CourseDetail />} />
        <Route path="teacher/:id" element={<TeacherDetail />} />

        <Route path="contact-us" element={<Contact />} />
        <Route path="faq" element={<Faq />} />

        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      {/* ================= ADMIN ================= */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="courses" element={<CoursesList />} />
        <Route path="teachers" element={<TeachersList />} />
        <Route path="users" element={<UsersList />} />
        <Route path="categories" element={<CategoriesList />} />
      </Route>

      {/* ================= USER ================= */}
      <Route
        path="/user"
        element={
          <ProtectedRoute role="user">
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<UserDashboardHome />} />
        <Route path="courses" element={<MyCourses />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </>
  )
);

export default appRoutes;