import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Loans from "./pages/Loans";
import Cards from "./pages/Cards";
import Deposits from "./pages/Deposits";
import Accounts from "./pages/Accounts";
import Transfers from "./pages/Transfers";
import Securities from "./pages/Securities";
import Contacts from "./pages/Contacts";
import Favorites from "./pages/Favorites";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/loans" element={<Loans />} />
          <Route path="/cards" element={<Cards />} />
          <Route path="/deposits" element={<Deposits />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/transfers" element={<Transfers />} />
          <Route path="/securities" element={<Securities />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/favorites" element={<Favorites />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;