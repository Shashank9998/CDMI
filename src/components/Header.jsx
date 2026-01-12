// import React, { useState } from 'react';
// import { useNavigate, useLocation, Link } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import './Header.css';
// import logo from '../assets/creative-logo-blue.svg';

// const Header = ({ 
//   selectedCity: initialCity = 'Surat', 
//   onCityChange,
//   courseCategories: propCourseCategories 
// }) => {
//   const [selectedCity, setSelectedCity] = useState(initialCity);
//   const [showCityDropdown, setShowCityDropdown] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const cities = [
//     { id: 1, name: 'Surat', address: 'CDMI, Surat Main Branch' },
//     { id: 2, name: 'Ahmedabad', address: 'CDMI, Ahmedabad Branch' },
//     { id: 3, name: 'Vadodara', address: 'CDMI, Vadodara Branch' },
//     { id: 4, name: 'Rajkot', address: 'CDMI, Rajkot Branch' },
//   ];

//   const defaultCourseCategories = [
//     {
//       title: "Data Science & AI",
//       icon: "bi-cpu",
//       courses: [
//         "Data Science Course",
//         "Machine Learning",
//         "Artificial Intelligence",
//         "Deep Learning",
//         "Data Analytics"
//       ]
//     },
//     {
//       title: "Web Development",
//       icon: "bi-code-slash",
//       courses: [
//         "Full Stack Web Development", 
//         "Frontend Development",
//         "Backend Development",
//         "MERN Stack",
//         "MEAN Stack"
//       ]
//     },
//     {
//       title: "Mobile & Game Dev",
//       icon: "bi-phone",
//       courses: [
//         "Mobile App Development",
//         "Android Development",
//         "iOS Development",
//         "Game Development",
//         "AR/VR Game Development"
//       ]
//     },
//     {
//       title: "Design & Multimedia",
//       icon: "bi-palette",
//       courses: [
//         "UI/UX Design",
//         "Graphic Design",
//         "Video Editing",
//         "Animation",
//         "Web Design"
//       ]
//     }
//   ];

//   const courseCategories = propCourseCategories || defaultCourseCategories;

//   const handleCitySelect = (city) => {
//     setSelectedCity(city.name);
//     setShowCityDropdown(false);
//     if (onCityChange) {
//       onCityChange(city);
//     }
//   };

//   const isActiveLink = (path) => {
//     return location.pathname === path || 
//            location.pathname.startsWith(path + '/');
//   };

//   const generateCourseLink = (course) => {
//     return `/courses/${course.toLowerCase().replace(/ /g, '-')}`;
//   };

//   return (
//     <>
//       {/* ===== TOP INFO BAR WITH CITY SELECTOR ===== */}
//       <div className="top-info-bar">
//         <div className="container">
//           <div className="d-flex justify-content-between align-items-center py-2">
//             {/* Left: Contact Info & City Selector */}
//             <div className="d-flex align-items-center">
//               {/* Contact Info */}
//               <div className="me-4">
//                 <i className="bi bi-envelope me-1"></i>
//                 {/* <span>info@cdmi.in</span> */}
//                 <a href="mailto:info@cdmi.in" style={{color: "white", textDecoration: "none"}}>info@cdmi.in</a>
//               </div>
              
//               <div className="d-flex contact-info">
//                 <div className="me-4">
//                   <i className="bi bi-telephone me-1"></i>
//                   {/* <span>+91 98765 43210</span> */}
//                    <a href="tel:+919876543210" style={{color: "white", textDecoration: "none"}}>+91 98765 43210</a>
//                 </div>
//               </div>

//               <div className="me-4">
//                 <i className="bi bi-clock me-1"></i>
//                 <span>HAVE ANY QUESTION ? Mon-Sat: 9:00AM - 6:00PM</span>
//               </div>
//             </div>

//             {/* Right: Social Icons & Timing */}
//             <div className="d-flex align-items-center">
//               {/* City Dropdown */}
//               <div className="city-selector me-4 position-relative">
//                 <button 
//                   className="btn-city-selector d-flex align-items-center"
//                   onClick={() => setShowCityDropdown(!showCityDropdown)}
//                   onBlur={() => setTimeout(() => setShowCityDropdown(false), 200)}
//                 >
//                   <i className="bi bi-geo-alt me-2"></i>
//                   <span className="city-name">{selectedCity}</span>
//                   <i className="bi bi-chevron-down ms-2"></i>
//                 </button>
                
//                 {showCityDropdown && (
//                   <div className="city-dropdown">
//                     <div className="city-dropdown-header">
//                       <i className="bi bi-geo-alt me-2"></i>
//                       Select Your City
//                     </div>
//                     <div className="city-list">
//                       {cities.map(city => (
//                         <div 
//                           key={city.id}
//                           className={`city-item ${selectedCity === city.name ? 'active' : ''}`}
//                           onClick={() => handleCitySelect(city)}
//                           onMouseDown={(e) => e.preventDefault()}
//                         >
//                           <div className="city-item-name">{city.name}</div>
//                           <div className="city-item-address">{city.address}</div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
              
//               <div className="social-icons">
//                 {/* <a href="https://www.facebook.com" className="me-2"><i className="bi bi-facebook"></i></a>
//                 <a href="https://twitter.com" className="me-2"><i className="bi bi-twitter-x"></i></a>
//                 <a href="https://www.instagram.com" className="me-2"><i className="bi bi-instagram"></i></a>
//                 <a href="https://www.linkedin.com" className="me-2"><i className="bi bi-linkedin"></i></a>
//                 <a href="https://www.youtube.com" className="me-2"><i className="bi bi-youtube"></i></a> */}
//                 <a href="#" className="me-2"><i className="bi bi-facebook"></i></a>
//                 <a href="#" className="me-2"><i className="bi bi-twitter-x"></i></a>
//                 <a href="#" className="me-2"><i className="bi bi-instagram"></i></a>
//                 <a href="#" className="me-2"><i className="bi bi-linkedin"></i></a>
//                 <a href="#" className="me-2"><i className="bi bi-youtube"></i></a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ===== MAIN NAVBAR ===== */}
//       <nav className="navbar navbar-expand-lg main-navbar">
//         <div className="container">
//           {/* Mobile Toggle */}
//           <button 
//             className="navbar-toggler" 
//             type="button" 
//             data-bs-toggle="collapse" 
//             data-bs-target="#navbarMain"
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           {/* Logo */}
//           <Link className="navbar-brand" to="/">
//             <img 
//               src={logo} 
//               alt="CDMI Logo" 
//               height="50"
//               className="me-2"
//             />
//           </Link>

//           {/* Navigation */}
//           <div className="collapse navbar-collapse" id="navbarMain">
//             {/* Center Navigation */}
//             <ul className="navbar-nav mx-auto">
//               <li className="nav-item">
//                 <Link 
//                   className={`nav-link ${isActiveLink('/') ? 'active' : ''}`} 
//                   to="/"
//                 >
//                   Home
//                 </Link>
//               </li>

//               {/* Courses Mega Dropdown */}
//               <li className="nav-item dropdown cdmi-mega-menu">
//                 <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
//                   Courses
//                 </a>
//                 <div className="dropdown-menu courses-mega-menu p-4">
//                   <div className="container-fluid">
//                     <div className="row">
//                       {courseCategories.map((category, index) => (
//                         <div className="col-lg-3 col-md-6 mb-4" key={index}>
//                           <h6 className="category-title mb-3">
//                             <i className={`bi ${category.icon} me-2`}></i>
//                             {category.title}
//                           </h6>
//                           <div className="category-courses">
//                             {category.courses.map((course, courseIndex) => (
//                               <Link 
//                                 key={courseIndex}
//                                 to={generateCourseLink(course)}
//                                 className="d-block py-2 text-decoration-none course-link"
//                               >
//                                 <i className="bi bi-arrow-right-short me-2"></i>
//                                 {course}
//                               </Link>
//                             ))}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </li>

//               {/* Activities Dropdown */}
//               <li className="nav-item dropdown">
//                 <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
//                   Activities
//                 </a>
//                 <div className="dropdown-menu">
//                   <Link className="dropdown-item" to="/gallery">
//                     <i className="bi bi-images me-2"></i>Gallery
//                   </Link>
//                   <Link className="dropdown-item" to="/events">
//                     <i className="bi bi-calendar-event me-2"></i>Events
//                   </Link>
//                 </div>
//               </li>

//               {/* Blog */}
//               <li className="nav-item">
//                 <Link 
//                   className={`nav-link ${isActiveLink('/blog') ? 'active' : ''}`} 
//                   to="/blog"
//                 >
//                   Blog
//                 </Link>
//               </li>

//               {/* About Dropdown */}
//               <li className="nav-item dropdown">
//                 <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
//                   About Us
//                 </a>
//                 <div className="dropdown-menu">
//                   <Link className="dropdown-item" to="/about">
//                     <i className="bi bi-info-circle me-2"></i>About Us
//                   </Link>
//                   <Link className="dropdown-item" to="/success">
//                     <i className="bi bi-trophy me-2"></i>Success Story
//                   </Link>
//                   <Link className="dropdown-item" to="/faculty">
//                     <i className="bi bi-people me-2"></i>Our Faculty
//                   </Link>
//                   <div className="dropdown-divider"></div>
//                   <Link className="dropdown-item" to="/placement-partners">
//                     <i className="bi bi-handshake me-2"></i>Placement Partners
//                   </Link>
//                 </div>
//               </li>

//               {/* Placements */}
//               <li className="nav-item">
//                 <Link 
//                   className={`nav-link ${isActiveLink('/placements') ? 'active' : ''}`} 
//                   to="/placements"
//                 >
//                   Placements
//                 </Link>
//               </li>

//               {/* Get in Touch */}
//               <li className="nav-item">
//                 <Link 
//                   className={`nav-link ${isActiveLink('/contact') ? 'active' : ''}`} 
//                   to="/contact"
//                 >
//                   Get In Touch
//                 </Link>
//               </li>

//               {/* Student Login Dropdown */}
//               <li className="nav-item dropdown">
//                 <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
//                   Student Login
//                 </a>
//                 <div className="dropdown-menu">
//                   <Link className="dropdown-item" to="/student-login">
//                     <i className="bi bi-person-circle me-2"></i>Student Login
//                   </Link>
//                   <Link className="dropdown-item" to="/showcase">
//                     <i className="bi bi-display me-2"></i>Showcase
//                   </Link>
//                 </div>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default Header;

// src/components/CdmiHeader.jsx - COMPLETE SINGLE FILE
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Header.css';
import logo from '../assets/creative-logo-blue.svg';


const CdmiHeader = () => {
  // City state
  const [selectedCity, setSelectedCity] = useState('Surat');
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  // Navigation data as props object
  const navData = {
    courseCategories: [
      {
        title: "Data Science & AI",
        icon: "bi-cpu",
        courses: ["Data Science Course", "Machine Learning", "Artificial Intelligence", "Deep Learning", "Data Analytics"]
      },
      {
        title: "Web Development",
        icon: "bi-code-slash",
        courses: ["Full Stack Web Development", "Frontend Development", "Backend Development", "MERN Stack", "MEAN Stack"]
      },
      {
        title: "Mobile & Game Dev",
        icon: "bi-phone",
        courses: ["Mobile App Development", "Android Development", "iOS Development", "Game Development", "AR/VR Game Development"]
      },
      {
        title: "Design & Multimedia",
        icon: "bi-palette",
        courses: ["UI/UX Design", "Graphic Design", "Video Editing", "Animation", "Web Design"]
      }
    ],
    activities: [
      { link: "/gallery", icon: "bi-images", label: "Gallery" },
      { link: "/events", icon: "bi-calendar-event", label: "Events" }
    ],
    knownUs: [
      { link: "/about", icon: "bi-info-circle", label: "About Us" },
      { link: "/success", icon: "bi-trophy", label: "Success Story" },
      { link: "/faculty", icon: "bi-people", label: "Our Faculty" },
      { divider: true },
      { link: "/placement-partners", icon: "bi-handshake", label: "Placement Partners" }
    ],
    studentLogin: [
      { link: "/student-login", icon: "bi-person-circle", label: "Student Login" },
      { link: "/showcase", icon: "bi-display", label: "Showcase" }
    ]
  };

  // CoursesDropdown Component (Props-driven)
  const CoursesDropdown = ({ courseCategories }) => (
    <li className="nav-item dropdown cdmi-mega-menu">
      <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
        Courses
      </a>
      <div className="dropdown-menu courses-mega-menu p-4">
        <div className="container-fluid">
          <div className="row">
            {courseCategories.map((category, index) => (
              <div className="col-lg-3 col-md-6 mb-4" key={index}>
                <h6 className="category-title mb-3">
                  <i className={`bi ${category.icon} me-2`}></i>
                  {category.title}
                </h6>
                <div className="category-courses">
                  {category.courses.map((course, courseIndex) => (
                    <a 
                      key={courseIndex}
                      href={`/courses/${course.toLowerCase().replace(/ /g, '-')}`}
                      className="d-block py-2 text-decoration-none course-link"
                    >
                      <i className="bi bi-arrow-right-short me-2"></i>
                      {course}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </li>
  );

  // ActivitiesDropdown Component (Props-driven)
  const ActivitiesDropdown = ({ activities }) => (
    <li className="nav-item dropdown">
      <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
        Activities
      </a>
      <div className="dropdown-menu">
        {activities.map((activity, index) => (
          <a key={index} className="dropdown-item" href={activity.link}>
            <i className={`bi ${activity.icon} me-2`}></i>
            {activity.label}
          </a>
        ))}
      </div>
    </li>
  );

  // KnownUsDropdown Component (Props-driven)
  const KnownUsDropdown = ({ knownUs }) => (
    <li className="nav-item dropdown">
      <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
        Known Us
      </a>
      <div className="dropdown-menu">
        {knownUs.map((item, index) => {
          if (item.divider) return <div key={index} className="dropdown-divider"></div>;
          return (
            <a key={index} className="dropdown-item" href={item.link}>
              <i className={`bi ${item.icon} me-2`}></i>
              {item.label}
            </a>
          );
        })}
      </div>
    </li>
  );

  // StudentLoginDropdown Component (Props-driven)
  const StudentLoginDropdown = ({ studentLogin }) => (
    <li className="nav-item dropdown">
      <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
        Student Login
      </a>
      <div className="dropdown-menu">
        {studentLogin.map((item, index) => (
          <a key={index} className="dropdown-item" href={item.link}>
            <i className={`bi ${item.icon} me-2`}></i>
            {item.label}
          </a>
        ))}
      </div>
    </li>
  );

  return (
    <>
      {/* ===== TOP INFO BAR ===== */}
      <div className="top-info-bar">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center py-2">
            {/* Left: Contact Info */}
            <div className="d-flex align-items-center">
              <div className="me-4">
                <i className="bi bi-envelope me-1"></i>
                {/* <span>info@cdmi.in</span> */}
                <a href="mailto:info@cdmi.in" style={{color: "white", textDecoration: "none"}}>info@cdmi.in</a>
              </div>
              <div className="me-4">
                <i className="bi bi-telephone me-1"></i>
                {/* <span>+91 98765 43210</span> */}
                <a href="tel:+919876543210" style={{color: "white", textDecoration: "none"}}>+91 98765 43210</a>
              </div>
              <div>
                <i className="bi bi-clock me-1"></i>
                <span>Mon-Sat: 9:00AM - 6:00PM</span>
              </div>
            </div>

            {/* Right: City Selector & Social */}
            <div className="d-flex align-items-center">
              <div className="city-selector me-4 position-relative">
                <button 
                  className="btn-city-selector d-flex align-items-center"
                  onClick={() => setShowCityDropdown(!showCityDropdown)}
                  onBlur={() => setTimeout(() => setShowCityDropdown(false), 200)}
                >
                  <i className="bi bi-geo-alt me-2"></i>
                  <span className="city-name">{selectedCity}</span>
                  <i className="bi bi-chevron-down ms-2"></i>
                </button>
                
                {showCityDropdown && (
                  <div className="city-dropdown">
                    <div className="city-dropdown-header">
                      <i className="bi bi-geo-alt me-2"></i>
                      Select Your City
                    </div>
                    <div className="city-list">
                      {[
                        { id: 1, name: 'Surat', address: 'CDMI, Surat Main Branch' },
                        { id: 2, name: 'Ahmedabad', address: 'CDMI, Ahmedabad Branch' },
                        { id: 3, name: 'Vadodara', address: 'CDMI, Vadodara Branch' },
                        { id: 4, name: 'Rajkot', address: 'CDMI, Rajkot Branch' }
                      ].map(city => (
                        <div 
                          key={city.id}
                          className={`city-item ${selectedCity === city.name ? 'active' : ''}`}
                          onClick={() => {
                            setSelectedCity(city.name);
                            setShowCityDropdown(false);
                          }}
                          onMouseDown={(e) => e.preventDefault()}
                        >
                          <div className="city-item-name">{city.name}</div>
                          <div className="city-item-address">{city.address}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="social-icons">
                {/* <a href="https://www.facebook.com" className="me-2"><i className="bi bi-facebook"></i></a>
                 <a href="https://twitter.com" className="me-2"><i className="bi bi-twitter-x"></i></a>
                 <a href="https://www.instagram.com" className="me-2"><i className="bi bi-instagram"></i></a>
                 <a href="https://www.linkedin.com" className="me-2"><i className="bi bi-linkedin"></i></a>
                 <a href="https://www.youtube.com" className="me-2"><i className="bi bi-youtube"></i></a> */}
                 <a href="#" className="me-2"><i className="bi bi-facebook"></i></a>
                 <a href="#" className="me-2"><i className="bi bi-twitter-x"></i></a>
                 <a href="#" className="me-2"><i className="bi bi-instagram"></i></a>
                 <a href="#" className="me-2"><i className="bi bi-linkedin"></i></a>
                 <a href="#" className="me-2"><i className="bi bi-youtube"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN NAVBAR ===== */}
      <nav className="navbar navbar-expand-lg main-navbar">
        <div className="container">
          <a className="navbar-brand" href="/">
            <img src={logo} alt="CDMI Logo" height="50" className="me-2" />
            
          </a>

          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarMain"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarMain">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <a className="nav-link active" href="/">Home</a>
              </li>
              
              <CoursesDropdown courseCategories={navData.courseCategories} />
              <ActivitiesDropdown activities={navData.activities} />
              
              <li className="nav-item">
                <a className="nav-link" href="/blog">Blog</a>
              </li>
              
              <KnownUsDropdown knownUs={navData.knownUs} />
              
              <li className="nav-item">
                <a className="nav-link" href="/placements">Placements</a>
              </li>
              
              <li className="nav-item">
                <a className="nav-link" href="/contact">Get In Touch</a>
              </li>
              
              <StudentLoginDropdown studentLogin={navData.studentLogin} />
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default CdmiHeader;