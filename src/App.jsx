// import "./App.css";

// Import Route and our components
import { Route, Routes } from "react-router-dom";
// import Currencies from "./src/pages/currencies";
// import Main from "./src/pages/Main";
// import Price from "./src/./pages/price";
// import Nav from "./components/nav";
import Currencies from "./pages/Currencies";
import Main from "./pages/Main";
import Price from "./pages/Price";
import Nav from "./components/Nav";

export default function App () {
  // We will use the Route component, path attribute, and element attribute to specify each route.
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Main/>}/>
        <Route path="/currencies" element={<Currencies/>}/>
        <Route path="/price" element={<Price/>}/>
        <Route path="/price/:symbol" element={<Price/>}/>
      </Routes>
    </div>
  );
}