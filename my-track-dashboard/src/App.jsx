import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import "./App.css";

import { queryClient } from "./lib/queryClient";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import Layout from "./components/Layout";

import Login from "./views/Login/Login";
import Home from "./views/Home";
import GetAllEmploye from "./views/Employe/GetAllEmploye";
import UpdateEmploye from "./views/Employe/UpdateEmploye";
import Conge from "./views/Conge/Conge";
import Paiement from "./views/Paiement/Paiement";
import GetAllDocument from "./views/Document/GetAllDoc";
import UpdateDoc from "./views/Document/UpdateDoc";
import Compose from "./views/Compose/Compose";
import Inbox from "./views/Inbox/Inbox";
import Read from "./views/Read/Read";
import Calendarb from "./views/Calendar/Calendarb";
import StatusForm from "./views/StatusForm/StatusForm";
import Error from "./views/Error/Error";

import DemandeService from "./service/DemandeService";
import DemandePService from "./service/DemandePService";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <div className="App">
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />

              {/* Protected area: one shared layout (Navbar/Sidebar/Footer). */}
              <Route
                element={
                  <PrivateRoute>
                    <Layout />
                  </PrivateRoute>
                }
              >
                <Route path="/" element={<Home />} />
                <Route path="/employe" element={<GetAllEmploye />} />
                <Route path="/updateemploye/:id" element={<UpdateEmploye />} />
                <Route path="/conge" element={<Conge />} />
                <Route path="/paiement" element={<Paiement />} />
                <Route path="/getalldoc" element={<GetAllDocument />} />
                <Route path="/updatedoc/:id" element={<UpdateDoc />} />
                <Route path="/compose" element={<Compose />} />
                <Route path="/inbox" element={<Inbox />} />
                <Route path="/read/:id" element={<Read />} />
                <Route path="/horaire" element={<Calendarb />} />

                {/* Deduplicated status routes (were 4 near-identical pages). */}
                <Route
                  path="/updatestatus/:id"
                  element={<StatusForm service={DemandeService} backTo="/conge" queryKey="conge" />}
                />
                <Route
                  path="/updatestatusR/:id"
                  element={<StatusForm service={DemandeService} backTo="/conge" queryKey="conge" />}
                />
                <Route
                  path="/updatestatusP/:id"
                  element={<StatusForm service={DemandePService} backTo="/paiement" queryKey="paiement" />}
                />
                <Route
                  path="/updatestatusPR/:id"
                  element={<StatusForm service={DemandePService} backTo="/paiement" queryKey="paiement" />}
                />

                <Route path="*" element={<Error />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </div>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
