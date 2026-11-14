
import { Routes, Route } from 'react-router-dom';
import Dashboard from '../../coding-frontend/src/Pages/Dashboard';
import Certificate from '../../coding-frontend/src/Pages/Certificates';
import  Hackthons from '../../coding-frontend/src/Pages/Hackthons';
import Nav from '../../coding-frontend/src/Nav';
import Leaderboard from '../../coding-frontend/src/Pages/Leaderboard';
 import Problems from '../../coding-frontend/src/Pages/Problems';
 import ProblemDetails from '../../coding-frontend/src/Pages/ProblemDetails';
 import Resister from '../../coding-frontend/src/Pages/Register';
 import Submission from '../../coding-frontend/src/Pages/Submissions';
 import SubmissionResult from "../../coding-frontend/src/Pages/SubmissionResult";
import MySubmissions from "../../coding-frontend/src/Pages/MySubmissions";
 function App() {
  return (
    <div>
     <Nav/>

      <Routes>
        
        <Route
          path="/"
          element={<Dashboard/>}
        />
      </Routes>
      <Routes>
        <Route
          path="certificates"
          element={<Certificate/>}
        />
      </Routes>
      <Routes>
        <Route
          path="hackthons"
          element={<Hackthons/>}
        />
      </Routes>
      
      <Routes>
        <Route
          path="leaderboard"
          element={<Leaderboard/>}
        />
      </Routes>
      <Routes>
        <Route
          path="certificates"
          element={<Certificate/>}
        />
      </Routes>
      
      <Routes>
        <Route
          path="problems"
          element={<Problems/>}
        />
      </Routes>
      <Routes>
        <Route
          path="problems/:id"
          element={<ProblemDetails/>}
        />
      </Routes>
      <Routes>
        <Route
          path="register"
          element={<Resister/>}
        />
      </Routes>
      <Routes>
        <Route
          path="submissions/:id"
          element={<SubmissionResult/>}
        />
      </Routes>
    
       
      <Routes>
        <Route
          path="/my-submissions"
          element={<MySubmissions/>}
        />
      </Routes>
      
      
    </div>
  );
}

export default App;