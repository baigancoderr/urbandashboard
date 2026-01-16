import { useParams } from "react-router-dom";
import { READYMADES } from "../../Data/readymadeProperties";

import ReadymadeLeft from "./components/ReadymadeLeft";
import ReadymadeSidebar from "./components/ReadymadeSidebar";

export default function ReadymadeDetails() {
  const { id } = useParams();
  const property = READYMADES.find((p) => p.id === id);

  if (!property) {
    return <div className="p-10">Property not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">

      {/* LEFT */}
      <div className="lg:col-span-2">
        <ReadymadeLeft property={property} />
      </div>

      {/* RIGHT FIXED */}
      <div className="lg:col-span-1">
        <ReadymadeSidebar property={property} />
      </div>

    </div>
  );
}
