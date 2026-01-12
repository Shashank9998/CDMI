// import './App.css';
// import Header from './components/Header';

// function App() {
//   return (
//     <div>
//       <Header />
//     </div>
//   );
// }

// export default App;
// src/App.jsx
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Header from './components/Header';
// // import Home from './pages/Home';
// // import Courses from './pages/Courses';
// // import About from './pages/About';
// // import Contact from './pages/Contact';
// // import Blog from './pages/Blog';
// // import Activities from './pages/Activities';
// // import StudentZone from './pages/StudentZone';

// // Import Font Awesome
// // import { library } from '@fortawesome/fontawesome-svg-core';
// // import { fas } from '@fortawesome/free-solid-svg-icons';
// // import { far } from '@fortawesome/free-regular-svg-icons';
// // import { fab } from '@fortawesome/free-brands-svg-icons';

// // library.add(fas, far, fab);

// function App() {
//   return (
//     <Router>
//       <div className="App">
//         <Header />
//         <main>
//           {/* <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/courses/*" element={<Courses />} />
//             <Route path="/about/*" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/blog/*" element={<Blog />} />
//             <Route path="/activities/*" element={<Activities />} />
//             <Route path="/student-zone/*" element={<StudentZone />} />
//           </Routes> */}
//         </main>
//       </div>
//     </Router>
//   );
// }

// export default App;

// App.jsx
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
// import Home from "./Pages/Home";

function App() {
  return (
    <>
      <Header />
      <Routes>
        {/* <Route path="/" element={<Home />} /> */}
      </Routes>
    </>
  );
}

export default App;
