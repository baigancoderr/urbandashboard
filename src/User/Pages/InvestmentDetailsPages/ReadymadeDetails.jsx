import { useParams } from "react-router-dom";
import { READYMADES } from "../../Data/readymadeProperties";
import { BiArrowBack } from "react-icons/bi";
import ReadymadeLeft from "./components/ReadymadeLeft";
import ReadymadeSidebar from "./components/ReadymadeSidebar";
import {  useNavigate } from "react-router-dom";
export default function ReadymadeDetails() {
  const { id } = useParams();
  const property = READYMADES.find((p) => p.id === id);
const navigate = useNavigate();

  if (!property) {
    return <div className="p-10">Property not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-0.2 md:px-4 py-8 space-y-6">

      {/* ===== TOP BACK BAR (FULL WIDTH) ===== */}
      <div
  onClick={() => navigate(-1)}
  className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer hover:text-blue-600 transition"
>
  <BiArrowBack className="text-lg" />
  <span>Back to Under Construction Projects</span>
</div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT */}
        <div className="lg:col-span-2">
          <ReadymadeLeft property={property} />
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-1">
          <ReadymadeSidebar property={property} />
        </div>

      </div>
    </div>
  );
}
