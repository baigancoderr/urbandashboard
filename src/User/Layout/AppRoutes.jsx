import { Routes, Route } from "react-router-dom";
import Investments from "../Pages/Investments";
import ReadymadeDetails from "../Pages/InvestmentDetailsPages/ReadymadeDetails";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/investments" element={<Investments />} />

      <Route
  path="/investments/readymade/:id"
  element={<ReadymadeDetails />}
/>

    </Routes>
  );
}
