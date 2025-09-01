import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home"
import "bootstrap/dist/css/bootstrap.min.css";

import People from "./components/People"
import Navigation from "./components/Navigation";
import NoPage from "./components/NoPage";
import Person from "./components/Person";
import{staff} from './data/staff';
import FoodOrders from "./components/FoodOrders.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigation />}>
          <Route path="/" element={<Home />} />
          <Route path="aboutus" element={<People staff={staff}/>}>
            <Route path=":personId" element={<Person staff={staff} />} />
          </Route>
             <Route path="orders" element={<FoodOrders />} /> 
          <Route path="*" element={<NoPage />} />
        </Route>
      
      </Routes>
    </BrowserRouter>
  );
}
export default App;
