import { useState } from "react";

import { AiOutlineHome } from "react-icons/ai";
import { BiDollarCircle } from "react-icons/bi";
import { PiFlaskBold } from "react-icons/pi";

import one from '../../assets/userImages/images/invest plan/1.png'
import two from '../../assets/userImages/images/invest plan/2.jpg'
import three from '../../assets/userImages/images/invest plan/1.png'

/* ================= TABS ================= */

const TABS = [
  { key: "readymade", label: "Readymade Project", des: "Fixed rental income", icon: <AiOutlineHome /> },
  { key: "tokenized", label: "Tokenized Project", des: "Blockchain ownership", icon: <BiDollarCircle /> },
  { key: "construction", label: "Under Construction", des: "Secured income during build", icon: <PiFlaskBold /> },
];

/* ================= STATS ================= */

const STATS_BY_TAB = {
  readymade: [
    {
      label: "Total Properties",
      value: "248",
      sub: "Available for investment",
      bg: "bg-gradient-to-br from-[#2B7FFF] to-[#155DFC]",
    },
    {
      label: "Avg. APR",
      value: "11.2%",
      sub: "Annual return rate",
      bg: "bg-gradient-to-br from-[#00C950] to-[#00A63E]",
    },
    {
      label: "Total Invested",
      value: "$24.5M",
      sub: "Platform wide",
      bg: "bg-gradient-to-br from-[#AD46FF] to-[#9810FA]",
    },
    {
      label: "Active Investors",
      value: "1,842",
      sub: "Verified users",
      bg: "bg-gradient-to-br from-[#FF6900] to-[#F54900]",
    },
  ],

  tokenized: [
    {
      label: "Total Properties",
      value: "3",
      sub: "Tokenized on blockchain",
      bg: "bg-gradient-to-br from-[#AD46FF] to-[#9810FA]",
    },
    {
      label: "Market Cap",
      value: "$14.3M",
      sub: "Total value locked",
      bg: "bg-gradient-to-br from-[#2B7FFF] to-[#155DFC]",
    },
    {
      label: "Avg. Appreciation",
      value: "$18.5M",
      sub: "Token price growth",
      bg: "bg-gradient-to-br from-[#00C950] to-[#00A63E]",
    },
    {
      label: "24h Volume",
      value: "$365K",
      sub: "Trading activity",
      bg: "bg-gradient-to-br from-[#FF6900] to-[#F54900]",
    },
  ],

  construction: [
    {
      label: "Total Properties",
      value: "248",
      sub: "Available for investment",
      bg: "bg-gradient-to-br from-[#2B7FFF] to-[#155DFC]",
    },
    {
      label: "Avg. APR",
      value: "11.2%",
      sub: "Annual return rate",
      bg: "bg-gradient-to-br from-[#00C950] to-[#00A63E]",
    },
    {
      label: "Total Invested",
      value: "$24.5M",
      sub: "Platform wide",
      bg: "bg-gradient-to-br from-[#AD46FF] to-[#9810FA]",
    },
    {
      label: "Active Investors",
      value: "1842",
      sub: "Verified users",
      bg: "bg-gradient-to-br from-[#FF6900] to-[#F54900]",
    },
  ],
};

import { FiArrowUpRight } from "react-icons/fi";
import { IoTrendingUpOutline } from "react-icons/io5";
import { LuLock } from "react-icons/lu";

/* ================= PROPERTIES ================= */

import { FiUsers } from "react-icons/fi";



const PROPERTIES = [
  {
    id: 1,
    category: "readymade",
    title: "Manhattan Tower Residence",
    location: "Manhattan, New York",
    risk: "Medium Risk",
    deal: "🔥 Hot Deal",
    rate: "+8.3% 24h",
    value: "3.00M",
    tokenPrice: "12.50",
    investment: "10,000",
    slots: 147,
    slotsfilled: "51.0",
    progress: "153 / 300 slots",
    tokenperslot: "1,000",
    beds: 3,
    baths: 2,
    area: "150",
    growth: "15–25",
    image: one,
  },
  {
    id: 2,
    category: "tokenized",
    title: "Beverly Hills Estate",
    location: "Beverly Hills, California",
    risk: "Low Risk",
    value: "$5.00M",
    tokenPrice: "$28.75",
    slots: 68,
    progress: "132 / 200 slots",
    beds: 5,
    baths: 4,
    area: "450m²",
    growth: "20–30%",
    image: two,
  },
  {
    id: 3,
    category: "construction",
    title: "Miami Beach Condo",
    location: "Miami Beach, Florida",
    risk: "Medium-Low Risk",
    value: "$1.50M",
    tokenPrice: "$5.80",
    slots: 225,
    progress: "75 / 300 slots",
    beds: 2,
    baths: 2,
    area: "120m²",
    growth: "30–40%",
    image: three,
  },
];

export default function Investments() {
  const [activeTab, setActiveTab] = useState("readymade");

  const activeStats = STATS_BY_TAB[activeTab] || [];


  const filtered = PROPERTIES.filter(
    (item) => item.category === activeTab
  );

  

  return (
    <div className="space-y-8 dmfont">
      {/* ================= HEADER ================= */}
      <div>
        <h2 className="text-3xl dmfont font-Medium text-[#101828] pb-2">Investment</h2>
        <p className="text-[16px] font-Regular dmfont text-[#4A5565]">
          Explore investment opportunities in real estate
        </p>
      </div>

      {/* ================= TABS ================= */}
      <div className="flex gap-4 flex-wrap">
        {TABS.map((tab) => (
         <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-4 px-5 py-4  text-left transition-all duration-300
              ${
                activeTab === tab.key
                  ? " text-[#155DFC] border-b-[1.54px] border-b-[#155DFC] "
                  : " text-gray-600  hover:border-b-[1.54px] hover:border-b-[#155DFC]"
              }`}
          >
            {/* LEFT ICON */}
            <div
              className={`text-xl p-3 rounded-2xl flex-shrink-0 border-[0.5px] border-[#CECECE]
                ${
                  activeTab === tab.key
                    ? "text-[#FFFFFF] bg-gradient-to-r from-[#2460F5] to-[#3B1DDA]"
                    : "text-[#898989] bg-[#FFFFFF] hover:text-[#FFFFFF] hover:bg-gradient-to-r hover:from-[#2460F5] hover:to-[#3B1DDA]"
                }
              `}
            >
              {tab.icon}
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex flex-col">
              <span className="font-semibold text-lg leading-tight">
                {tab.label}
              </span>
              <p className="text-sm text-[#6A7282]">
                {tab.des}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        {activeStats.map((stat, i) => (
          <div
            key={i}
            className={`${stat.bg} text-white rounded-xl p-6`}
          >
            <p className="text-sm font-Regular pb-2">{stat.label}</p>
            <h3 className="text-3xl font-SemiBold pb-2">{stat.value}</h3>
            <p className="text-sm font-Regular">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* ================= PROPERTY GRID ================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((p) => {
          /* ================= READYMAD ================= */
          if (activeTab === "readymade") {
            return (
              <div
                key={p.id}
                className="bg-white rounded-2xl shadow border border-[#E5E7EB] overflow-hidden"
              >
                {/* ================= IMAGE ================= */}
                <div className="relative">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-[224px] w-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    {/* Risk */}
                    <span className="bg-[#FFFFFFF2] text-[#101828] text-xs px-3 py-1 rounded-full">
                      {p.risk}
                    </span>

                    {/* Hot Deal */}
                    <span className="bg-gradient-to-r from-[#FF6900] to-[#FB2C36] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                      {p.deal}
                    </span>

                  </div>

                  {/* 24h */}
                  <span className="absolute top-3 right-3 bg-[#00C950E5] text-white text-xs px-3 py-1 rounded-full">
                    {p.rate}
                  </span>

                  {/* Title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                    <h3 className="text-white font-semibold text-xl leading-tight">
                      {p.title}
                    </h3>
                    <p className="text-white/90 text-sm">{p.location}</p>
                  </div>
                </div>

                {/* ================= CONTENT ================= */}
                <div className="p-2 space-y-5">
                  {/* VALUE */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs text-[#6A7282] mb-1">Total Value</p>
                      <p className="text-lg font-semibold text-[#101828]">
                        ${p.value}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6A7282] mb-1">
                        Current Token Price
                      </p>
                      <p className="text-lg font-semibold text-[#101828]">
                        ${p.tokenPrice}
                      </p>
                    </div>
                  </div>

                  {/* ================= INVESTMENT SLOTS ================= */}
                  <div className="bg-gradient-to-br from-[#EFF6FF] to-[#FAF5FF] border border-[#DBEAFE] rounded-2xl p-4 space-y-3">
                    <div className="flex justify-between items-center ">
                      <div className="flex  gap-4 justify-between items-center">
                        <div className="rounded-lg  p-2 bg-gradient-to-br from-[#2B7FFF] to-[#9810FA] text-white text-md"><FiUsers /></div>
                        <div className="">
                          <p className="text-sm font-SemiBold text-[#101828]">
                            Investment Slots
                          </p>
                          <p className="text-xs text-[#4A5565]">
                            ${p.investment} per slot
                          </p>
                        </div>
                      </div>
                      <div className="gap-2">
                        <p className="text-blue-600 text-right font-semibold text-sm">
                          {p.slots}
                        </p>
                        <p className="text-[#4A5565] text-xs">
                          available
                        </p>
                      </div>
                    </div>

                    {/* Progress */}
                    <div>
                      <div className="flex justify-between text-xs text-[#4A5565] mb-1">
                        <span>Slots Filled</span>
                        <span>{p.slotsfilled}%</span>
                      </div>

                      <div className="h-2 bg-[#E5E7EB] rounded-full">
                        <div className="h-2 bg-gradient-to-r from-[#2B7FFF] to-[#9810FA] rounded-full w-[51%]" />
                      </div>

                      <div className="flex justify-between text-xs text-[#6A7282] mt-1">
                        <span>{p.progress}</span>
                        <span>{p.tokenperslot} tokens/slot</span>
                      </div>
                    </div>
                  </div>

                  {/* ================= PROPERTY DETAILS ================= */}
                  <div className="grid grid-cols-3 text-center">
                    <div>
                      <p className="text-xs text-[#6A7282]">Bedrooms</p>
                      <p className="font-semibold text-sm text-[#101828]">{p.beds}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6A7282]">Bathrooms</p>
                      <p className="font-semibold text-sm text-[#101828]">{p.baths}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6A7282]">Area</p>
                      <p className="font-semibold text-sm text-[#101828]">{p.area}m²</p>
                    </div>
                  </div>

                  {/* ================= TAGS ================= */}
                  <div className="flex gap-4 justify-between">
                    <div className="bg-[#F0FDF4] rounded-xl p-3 flex items-center gap-3 w-1/2">                      
                      {/* Left Icon */}
                      <div className="text-green-600 text-xl">
                        <IoTrendingUpOutline />
                      </div>
                      {/* Right Content */}
                      <div className="flex flex-col">
                        <div className="bg-green-50 text-[#4A5565] text-sm py-1 rounded-lg flex items-left w-fit">
                          Exp. Growth
                        </div>
                        <p className="font-semibold mt-1 text-sm  text-[#008236]">{p.growth}%</p>
                      </div>
                    </div>

                    <div className="bg-[#EFF6FF] rounded-xl p-3 flex items-center gap-3 w-1/2">
                      <div className="text-[#155DFC] text-xl"><LuLock /></div>
                      <div className="flex flex-col">
                        <div className=" bg-green-50 text-[#4A5565] text-sm py-1 rounded-lg flex items-left w-fit">
                          Transferable 
                        </div>
                        <p className="font-semibold mt-1 text-sm text-[#1447E6]">Yes</p>
                      </div> 
                    </div>
                  </div>

                  {/* ================= CTA ================= */}
                  <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2460F5] to-[#3B1DDA] text-white text-md font-Medium flex items-center justify-center gap-2">
                    View Details & Book Slot
                    <FiArrowUpRight className="text-lg" />
                  </button>

                </div>
              </div>

             
            );
          }

          /* ================= TOKENIZED ================= */
          if (activeTab === "tokenized") {
            return (
              <div key={p.id} className="bg-white rounded-2xl shadow border overflow-hidden">
                <div className="relative">
                  <img src={p.image} className="h-48 w-full object-cover" />
                  <span className="absolute top-3 left-3 bg-purple-600 text-white text-xs px-2 py-1 rounded">
                    Ethereum
                  </span>
                  <span className="absolute top-3 right-3 bg-green-500 text-white text-xs px-2 py-1 rounded">
                    +15.0%
                  </span>
                </div>

                <div className="p-4 space-y-4">
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="text-sm text-gray-500">{p.location}</p>

                  <p className="text-xl font-bold">{p.value}</p>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-blue-50 p-2 rounded">
                      <p className="text-gray-500">Token Price</p>
                      <p className="font-semibold text-blue-600">{p.tokenPrice}</p>
                    </div>
                    <div className="bg-green-50 p-2 rounded">
                      <p className="text-gray-500">Appreciation</p>
                      <p className="font-semibold text-green-600">{p.growth}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 border rounded-xl py-2">
                      View Details
                    </button>
                    <button className="flex-1 bg-blue-600 text-white rounded-xl py-2">
                      Buy Tokens
                    </button>
                  </div>
                </div>
              </div>
            );
          }

          /* ================= CONSTRUCTION ================= */
          return (
            <div key={p.id} className="bg-white rounded-2xl shadow border overflow-hidden">
              <div className="relative">
                <img src={p.image} className="h-48 w-full object-cover" />
                <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                  Under Construction
                </span>
              </div>

              <div className="p-4 space-y-4">
                <h3 className="font-bold">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.location}</p>

                <div className="bg-orange-50 p-3 rounded">
                  <p className="text-sm mb-1">Construction Progress</p>
                  <div className="h-2 bg-gray-200 rounded">
                    <div className="h-2 bg-orange-500 rounded w-[35%]" />
                  </div>
                  <p className="text-right text-sm font-semibold mt-1">35%</p>
                </div>

                <div className="grid grid-cols-2 text-sm">
                  <div>
                    <p className="text-gray-500">Min Investment</p>
                    <p className="font-semibold">$10K</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Monthly Income</p>
                    <p className="font-semibold text-green-600">2.5%</p>
                  </div>
                </div>

                <button className="w-full py-2 rounded-xl bg-orange-500 text-white font-semibold">
                  View Progress & Invest →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
