import { useState } from "react";
import { useEffect } from "react";

import { FaHeart, FaShareAlt, FaBed, FaBath, FaExpandArrowsAlt ,FaCalendarAlt  } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { GrDocumentText } from "react-icons/gr";
import { HiDownload } from "react-icons/hi";
import { CiShoppingCart } from "react-icons/ci";
import { useRef } from "react";

const STAT_CONFIG = [
  {
    key: "beds",
    label: "Bedrooms",
    icon: <FaBed />,
    color: "text-blue-600",
  },
  {
    key: "baths",
    label: "Bathrooms",
    icon: <FaBath />,
    color: "text-purple-600",
  },
  {
    key: "area",
    label: "Total Area",
    icon: <FaExpandArrowsAlt  />,
    color: "text-green-600",
  },
  {
    key: "listed",
    label: "Listed",
    icon: <FaCalendarAlt  />,
    color: "text-orange-600",
  },
];




export default function ReadymadeLeft({ property }) {
  const [activeTab, setActiveTab] = useState("About Property");
  const [activeImage, setActiveImage] = useState(property.image);
  const [selectedSlots, setSelectedSlots] = useState(property.slotselect || 0);


const [animating, setAnimating] = useState(false);

useEffect(() => {
  const isMobile = window.innerWidth < 768;
  if (!isMobile) return;

  const interval = setInterval(() => {
    setAnimating(true);

    setTimeout(() => {
      setActiveImage((prev) => {
        const currentIndex = property.gallery.indexOf(prev);
        const nextIndex =
          currentIndex === property.gallery.length - 1 ? 0 : currentIndex + 1;
        return property.gallery[nextIndex];
      });
      setAnimating(false);
    }, 200);
  }, 3000);

  return () => clearInterval(interval);
}, [property.gallery]);

const mobileGalleryRef = useRef(null);
useEffect(() => {
  const isMobile = window.innerWidth < 768;
  if (!isMobile || !mobileGalleryRef.current) return;

  const container = mobileGalleryRef.current;
  let scrollAmount = 0;

  const interval = setInterval(() => {
    scrollAmount += 130;

    if (scrollAmount >= container.scrollWidth - container.clientWidth) {
      scrollAmount = 0;
    }

    container.scrollTo({
      left: scrollAmount,
      behavior: "smooth",
    });
  }, 2500);

  return () => clearInterval(interval);
}, []);



  return (

    <div className="bg-white rounded-2xl border p-3 md:p-6 space-y-6">

     
     

      {/* ================= GALLERY + FEATURE ================= */}
      <div className="grid grid-cols-12 gap-4">

        
        {/* LEFT GALLERY – desktop only */}
<div className="hidden md:block col-span-2 space-y-4">
  {property.gallery.map((img, i) => (
    <img
      key={i}
      src={img}
      onClick={() => {
        if (img === activeImage) return;
        setAnimating(true);
        setTimeout(() => {
          setActiveImage(img);
          setAnimating(false);
        }, 200);
      }}
      className={`w-full h-[82px] object-cover rounded-lg cursor-pointer border
      ${activeImage === img ? "ring-2 ring-blue-500" : ""}`}
    />
  ))}
</div>


        {/* FEATURE IMAGE */}
       <div className="col-span-12 md:col-span-10 relative overflow-hidden rounded-2xl">

<img
  key={activeImage}
  src={activeImage}
  className={`
    w-full h-[260px] md:h-[380px] object-cover rounded-2xl
    transition-all duration-500 ease-in-out
    ${animating ? "opacity-0 scale-105" : "opacity-100 scale-100"}
  `}
/>


  {/* OVERLAY */}
  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs">
      Available for Investment
    </span>

    <div className="flex gap-2">
      <button className="bg-white text-[#364153] p-2 rounded-full shadow">
        <FaHeart />
      </button>
      <button className="bg-white text-[#364153] p-2 rounded-full shadow">
        <FaShareAlt />
      </button>
    </div>
  </div>
</div>

{/* MOBILE GALLERY */}


{/* MOBILE GALLERY – below feature image */}




      </div>


      <div className="md:hidden mt-4 overflow-x-auto">
  <div
    className="flex gap-3 pb-2"
    ref={mobileGalleryRef}
  >
    {property.gallery.map((img, i) => (
      <img
        key={i}
        src={img}
        onClick={() => {
          setAnimating(true);
          setTimeout(() => {
            setActiveImage(img);
            setAnimating(false);
          }, 200);
        }}
        className={`
          flex-shrink-0 w-[120px] h-[90px] object-cover rounded-lg cursor-pointer border
          ${activeImage === img ? "ring-2 ring-blue-500" : ""}
        `}
      />
    ))}
  </div>
</div>

      {/* ================= TITLE ================= */}
      <div>
        <h1 className="text-xl md:text-3xl text-[#101828] font-semibold my-4 !mt-16">{property.title}</h1>
        <p className="flex items-center gap-1 text-gray-500 text-sm md:text-lg">
          <MdLocationOn />
          {property.location}
        </p>
      </div>

      
    
{/* ================= STATS ================= */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
  {STAT_CONFIG.map((item) => (
    <Stat
      key={item.key}
      icon={item.icon}
      value={property.stats[item.key]}  
      label={item.label}
      iconColor={item.color}
    />
  ))}
</div>




      {/* ================= TABS ================= */}
     <div className="grid grid-cols-2 md:grid-cols-4 w-full gap-3 mb-12">
  {["About Property", "Financial Details", "Documents", "Location"].map(tab => {
    const isActive = activeTab === tab;

    return (
      <button
        key={tab}
        onClick={() => setActiveTab(tab)}
        className={`
          px-3 py-3 text-m font-semibold transition
          ${isActive
            ? "text-blue-600 font-medium border border-blue-500 rounded-xl"
            : "text-[#0A0A0A]  border border-gray-200 rounded-xl"
          }
        `}
      >
        {tab}
      </button>
    );
  })}
</div>


{/* ================= ABOUT PROPERTY TAB ================= */}
{activeTab === "About Property" && (
  <div className="space-y-10">

    {/* DESCRIPTION */}
    <div>
     <h2 className="text-base sm:text-lg md:text-2xl font-[500] text-[#101828] !mb-6">
      Description
    </h2>
      <p className="text-sm md:text-base text-gray-600 whitespace-pre-line tracking-wide leading-relaxed md:leading-loose">
  {property.description}
</p>



    </div>

    {/* AMENITIES */}
    <div>
      <h2 className="text-xl font-semibold text-[#101828] mb-4">
        Amenities & Features
      </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {property.amenities.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-sm"
          >
            <span className="w-6 h-6 flex items-center justify-center rounded-full bg-green-500 text-white text-xs">
              ✓
            </span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>

  </div>
)}

{/* ================= FINANCIAL DETAILS TAB ================= */}
{activeTab === "Financial Details" && (
    <>
  <div className="space-y-8">

    {/* TITLE */}
   <h2 className="text-base sm:text-lg md:text-2xl font-[500] text-[#101828]">
      Investment Matrics
    </h2>

    {/* METRICS CARDS */}
    <div className="grid grid-cols-3  gap-4">
      <MetricCard
        title="Annual Yield"
        value={`${property.financials.metrics.annualYield}%`}
        subtitle="Expected return"
        bg="bg-blue-50"
        text="text-[#155DFC]"
      />
      <MetricCard
        title="Rental Income"
        value={`${property.financials.metrics.rentalIncome}%`}
        subtitle="Of investment"
        bg="bg-green-50"
        text="text-green-600"
      />
      <MetricCard
        title="Value Growth"
        value={`${property.financials.metrics.valueGrowth}%`}
        subtitle="Expected annually"
        bg="bg-purple-50"
        text="text-purple-600"
      />
    </div>

    {/* BREAKDOWN */}
    <div className="space-y-5">
      <h3 className="text-lg font-semibold text-[#101828]">
        Property Score Breakdown
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        {property.financials.breakdown.map((item, index) => {
          const percent = (item.value / item.max) * 100;

          return (
            <div key={index} className="space-y-2">
              <div className="flex justify-between text-sm text-gray-700">
                <span>{item.label}</span>
                <span>
                  {item.value}/{item.max}
                </span>
              </div>

              {/* BAR */}
              <div className="w-full h-3.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${percent}%`,
                    background:
                      "linear-gradient(90deg, #6390FF 0%, #11006E 100%)",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>

  </div>

  {/* ================= INVESTMENT SLOTS ================= */}
<div className="space-y-6 mt-6 bg-white pt-6  ">
  <div className="flex justify-between items-center mb-5">
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        Investment Slots Available
      </h3>
      <p className="text-base  text-gray-500">
        Each slot represents fractional ownership with {property.tokensPerSlot} tokens
      </p>
    </div>
   <div className="flex flex-col items-center text-blue-600 font-bold text-xl">
  <span className="mb-2">{property.availableTokens}</span>
  <span className="text-base font-normal text-gray-500">
    of {property.totalSlots} available
  </span>
</div>


  </div>

  {/* PROGRESS BAR */}
  {/* LABEL ABOVE BAR */}
<div className="flex justify-between  text-sm text-gray-700 font-medium">
  <span>Slots Filled</span>
  <span>
    {Math.round(
      ((property.totalSlots - property.availableTokens) / property.totalSlots) * 100
    )}
    %
  </span>
</div>

{/* PROGRESS BAR */}
<div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
  <div
    className="h-full rounded-full transition-all"
    style={{
      width: `${
        ((property.totalSlots - property.availableTokens) / property.totalSlots) * 100
      }%`,
      background: "linear-gradient(90deg, #6390FF 0%, #11006E 100%)",
    }}
  />
</div>


  {/* SLOT DETAILS */}
  <div className="grid grid-cols-3 gap-4 !mt-14">
    <div className="justify-between">
      <p className="text-gray-500 text-sm mb-3">Price per Slot</p>
      <p className="font-semibold text-[#101828] text-lg">${property.pricePerSlot}</p>
    </div>
    <div className="text-center">
      <p className="text-gray-500 text-sm mb-3">Tokens per Slot</p>
      <p className="font-semibold text-[#101828] text-lg">{property.tokensPerSlot}</p>
    </div>
    <div className="text-center">
      <p className="text-gray-500 text-sm mb-3">Token Value</p>
      <p className="font-semibold text-lg text-green-600">${property.tokenValue}</p>
    </div>
  </div>

  {/* SLOT SELECTION */}
  <div className="!mt-7">
     <h3 className="text-lg font-semibold text-gray-800 mb-3">Select Your Slots</h3>
    <p className="text-sm  text-gray-800 mb-8">Click on available slots to select  ({property.slotselect} selected)</p>

    <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
  {Array.from({ length: Math.min(property.totalSlots, 30) }).map((_, idx) => {
    const filled = idx >= property.availableSlots;
    return (
      <button
        key={idx}
        className={`h-12 w-12 text-[#6A7282] rounded-full text-sm font-medium ${
          filled
            ? "bg-[#D1D5DC] cursor-not-allowed"
            : "bg-[#D1D5DC] hover:bg-blue-500 hover:text-white"
        }`}
        disabled={filled}
      >
        {idx + 1}
      </button>
    );
  })}
</div>


<div className="flex items-center gap-3 text-xs text-gray-500 my-10">
  <div className="flex items-center gap-2">
    <span className="w-6 h-6 rounded-full bg-gray-300"></span>
    Filled
  </div>

  <div className="flex items-center gap-2">
    <span className="w-6 h-6 rounded-full border border-gray-400"></span>
    Available
  </div>

  <div className="flex items-center gap-2">
    <span className="w-6 h-6 rounded-full bg-[#5B5FFF]"></span>
    Selected
  </div>
</div>




    {/* QUICK SELECT */}
   {/* QUICK SELECT */}
<div className="mt-6">
  <p className="text-sm font-medium text-gray-700 mb-3">
    Quick Select
  </p>

  <div className="grid grid-cols-4 gap-3">
    {property.quickSlots.map((num) => {
      const isActive = selectedSlots === num;

      return (
        <button
          key={num}
          onClick={() => setSelectedSlots(num)}
          className={`
            py-3 rounded-xl text-sm font-medium transition
            border
            ${
              isActive
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-700 border-gray-300 hover:border-blue-500"
            }
          `}
        >
          {num} Slot{num > 1 && "s"}
        </button>
      );
    })}
  </div>
</div>



<button
  disabled={!selectedSlots}
  className={`
    mt-5 w-full flex items-center justify-center gap-2
    py-4 rounded-xl font-medium transition
    ${
      selectedSlots
        ? "bg-[#D1D5DC] text-[#6A7282] hover:bg-blue-700 hover:text-white"
        : "bg-gray-300 text-gray-500 cursor-not-allowed"
    }
  `}
>
  <CiShoppingCart className="text-xl" />
  Select Slots to Continue
</button>


  </div>

 <div className="mt-4 flex gap-3 items-start bg-blue-50 border border-blue-100 rounded-xl p-4">
  <span className="text-blue-600 text-lg">⚠️</span>
  <p className="text-sm text-blue-700 leading-relaxed">
    <span className="font-medium">Investment Notice:</span>{" "}
    Tokens will be issued to your wallet after payment confirmation.
    You can trade them on the marketplace or hold for capital appreciation.
  </p>
</div>

</div>

  </>

)}



{/* ================= DOCUMENTS TAB ================= */}
{activeTab === "Documents" && (
  <div className="space-y-6">

    <h2 className="text-base sm:text-lg md:text-2xl font-[500] text-[#101828]">
      Legal Documents
    </h2>

    <div className="space-y-4">
      {property.documents.map((doc, index) => (
        <div
          key={index}
         className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gray-50 rounded-xl px-3 md:px-4 py-4"

        >
          {/* LEFT */}
          <div className="flex items-center gap-4">
           <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 text-lg">
  <GrDocumentText className="text-xl" />
</div>


            <div>
              <p className="text-m font-[400] text-[#101828]">
                {doc.title}
              </p>
              <p className="text-xs text-gray-500">
                {doc.type}
              </p>
            </div>
          </div>

          {/* RIGHT */}
      <a
  href={doc.url}
  download
  className="
    flex items-center justify-center gap-2 
    bg-blue-500 text-white text-sm md:text-m
    px-4 py-3 rounded-xl 
    hover:bg-blue-700 transition
    w-full md:w-auto
  "
>
  <HiDownload className="text-lg" />
  Download
</a>

        </div>
      ))}
    </div>

  </div>
)}


{/* ================= LOCATION TAB ================= */}
{activeTab === "Location" && (
  <div className="space-y-6">

    {/* TITLE */}
    <h2 className="text-base sm:text-lg md:text-2xl font-[500] text-[#101828] ">
      Location
    </h2>

    {/* MAP */}
    <div className="w-full h-[320px] rounded-2xl overflow-hidden border">
      <iframe
        title="Property Location"
        src={`https://www.google.com/maps?q=${encodeURIComponent(
          property.locationInfo.address
        )}&output=embed`}
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>

  </div>
)}









    </div>
  );
}




const Stat = ({ icon, value, label, iconColor }) => {
  return (
    <div className="bg-white  rounded-xl p-4 flex flex-col items-center text-center space-y-2">

      {/* ICON */}
      <div
        className={`w-20 h-20 rounded-full flex items-center justify-center ${iconColor}`}
        style={{ backgroundColor: "#FAF5FF" }}
      >
        <span className="text-xl">{icon}</span>
      </div>

      {/* VALUE */}
      <p className=" text-xl text-gray-900">
        {value}
      </p>

      {/* LABEL */}
      <p className="text-s text-gray-600">
        {label}
      </p>

    </div>
  );
};


const MetricCard = ({ title, value, subtitle, bg, text }) => (
  <div className={`rounded-xl p-4 ${bg}`}>
    <p className={`text-xs ${text}  mb-1`}>
      {title.toUpperCase()}
    </p>
    <p className={`text-2xl font-semibold ${text}`}>
      {value}
    </p>
    <p className={`text-xs ${text} mt-1`}>
      {subtitle}
    </p>
  </div>
);
