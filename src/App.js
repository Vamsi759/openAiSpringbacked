// import React from "react";
// import { Routes, Route, Link } from "react-router-dom";
// import StudentsList from "./pages/StudentsList";
// import StudentForm from "./pages/StudentForm";
// import StudentDetails from "./pages/StudentDetails";
// import ChatbotFrontend from "./chat/Chat";
// function App() {
//   return (
//     <div className="App">
      
//         {/*       
//         <ChatbotFrontend />
//         </div> */}




//       <div>
//         <nav className="navbar navbar-dark bg-dark px-3">
//           <Link className="navbar-brand" to="/">Students</Link>
//           <Link className="btn btn-success" to="/add">Add Student</Link>
//         </nav>
//         <p>Here i am kittu</p>
//         <Routes>
//           <Route path="/" element={<StudentsList />} />
//           <Route path="/add" element={<StudentForm />} />
//           <Route path="/edit/:id" element={<StudentForm />} />
//           <Route path="/view/:id" element={<StudentDetails />} />
//         </Routes>
//       </div>
//     </div>

//   );
// }

// export default App;

import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import StudentsList from "./pages/StudentsList";
import StudentForm from "./pages/StudentForm";
import StudentDetails from "./pages/StudentDetails";

function App() {
  return (
    <div>
      <nav style={{ background: "#333", padding: "10px" }}>
        <Link style={{ color: "white", marginRight: "20px" }} to="/">Home</Link>
        <Link style={{ color: "white", marginRight: "20px" }} to="/add">Add Student</Link>
      </nav>

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<StudentsList />} />
          <Route path="/add" element={<StudentForm />} />
          <Route path="/edit/:id" element={<StudentForm />} />
          <Route path="/view/:id" element={<StudentDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
