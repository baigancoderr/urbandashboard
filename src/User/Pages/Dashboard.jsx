import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Chart } from "react-google-charts";
import { BiSolidOffer } from "react-icons/bi";
import { BsMicrosoftTeams } from "react-icons/bs";
import {
  FaChartLine,
  FaDollarSign,
  FaUsers,
  FaBullseye,
  FaCog,
  FaPeopleArrows,
  FaWallet,
} from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import { GiProfit, GiTakeMyMoney } from "react-icons/gi";
import { TbPigMoney } from "react-icons/tb";
import { GrAnnounce, GrMoney } from "react-icons/gr";
import { IoTodayOutline } from "react-icons/io5";
import { MdOutlineCalendarMonth, MdAutorenew } from "react-icons/md";
import { PiHandWithdrawDuotone } from "react-icons/pi";
import logoicon from "../../../src/assets/userImages/Logo/icon2.png";
import banner1 from "../../assets/userImages/images/embot-banner.png";
import banner2 from "../../assets/userImages/images/embot-banner-2.png";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Footer from "../Components/Comman/Footer";
import Wallets from "./Wallets";
import { useNavigate } from "react-router-dom";
import { appConfig } from "../../config/appConfig";
import SkeletonLoader from "../Components/Comman/Skeletons";
import { useDemoMode } from "../Contexts/DemoModeContext";
import { getDemoData } from "../Data/demoData";

const Dashboard = () => {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const { isDemoMode } = useDemoMode();

  // Default dashboard data to prevent undefined access
  const defaultDashboardData = {
    userName: "Loading...",
    referralCode: "N/A",
    walletAddress: "",
    wallets: {
      myWallet: "$0.00",
      depositWallet: "$0.00",
      principleWallet: "$0.00",
      emgtWallet: "$0.00",
      referralWallet: "$0.00",
      totalInvestment: "$0.00",
      totalWalletBalance: "$0.00",
      latestLevelRank: "N/A",
    },
    profitTracker: {
      investment: "$0.00",
      earnings: "$0.00",
      earningWithoutCap: "$0.00",
      earningsTimes: "$0.00",
    },
    teamBusiness: {
      directBusiness: "$0.00",
      totalTeamBusiness: "$0.00",
      todayTeamBusiness: "$0.00",
    },
    incomes: {
      roiIncome: "$0.00",
      levelIncome: "$0.00",
      bonusIncome: "$0.00",
      totalLevelRewards: "$0.00",
      dailyIncome: "$0.00",
      monthlyIncome: "$0.00",
    },
    transactions: {
      totalEarning: "$0.00",
      totalWithdraw: "0.00",
    },
    teamStats: {
      totalTeam: 0,
      myDirect: 0,
      indirect: 0,
    },
    tokenOverview: {
      price: 0,
    },
    referralLink: "N/A",
    userEmail: "N/A",
    user: {
      binary_daily_cap: 0,
      country: "N/A",
      first_name: "Unknown",
      last_name: "User",
      rank: "N/A",
      sponsor_id: "N/A",
      user_id: "N/A",
      verified: false,
    },
  };

  const {
    data: dashboardData = defaultDashboardData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["dashboardData"],
    queryFn: async () => {
      const token =
        localStorage.getItem("authToken") ||
        sessionStorage.getItem("authToken");
      if (!token) {
        throw new Error("No authentication token found. Please log in.");
      }
      const response = await fetch(`${appConfig.baseURL}/api/auth/dashboard`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Invalid token. Please log in again.");
        }
        throw new Error("Failed to load dashboard data.");
      }
      const data = await response.json();
      const referralLink = data.referral_link || "N/A";
      const referralCode = referralLink.split('referral=')[1] || data.user.user_id || "N/A";
      return {
        userName: `${data.user?.first_name || "Unknown"} ${data.user?.last_name || "User"}`,
        referralCode,
        walletAddress: data.walletAddress || "",
        wallets: {
          myWallet: data.wallets?.myWallet
            ? `${Number(
              data.wallets.myWallet.replace("$", "")
            ).toLocaleString()}`
            : "0.00",
          depositWallet: data.wallets?.depositWallet
            ? `${Number(
              data.wallets.depositWallet.replace("$", "")
            ).toLocaleString()}`
            : "0.00",
          referralWallet: data.wallets?.referralWallet
            ? `${Number(
              data.wallets.referralWallet.replace("$", "")
            ).toLocaleString()}`
            : "0.00",
          principleWallet: data.wallets?.principleWallet
            ? `${Number(
              data.wallets.principleWallet.replace("$", "")
            ).toLocaleString()}`
            : "0.00",
          emgtWallet: data.wallets?.emgtWallet
            ? `${Number(data.wallets.emgtWallet)}`
            : "0.00",
          totalInvestment: data.wallets?.totalInvestment
            ? `${Number(
              data.wallets.totalInvestment.replace("$", "")
            ).toLocaleString()}`
            : "0.00",
          latestLevelRank: data.user?.rank || data.wallets?.latestLevelRank || "N/A",
          totalWalletBalance: data.wallets?.totalWalletBalance
            ? `${Number(
              data.wallets.totalWalletBalance.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
        },
        profitTracker: {
          investment: data.profitTracker?.investment
            ? `${Number(
              data.profitTracker.investment.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
          earning: data.profitTracker?.earning
            ? `${Number(
              data.profitTracker.earning.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
          earningWithoutCap: data.profitTracker?.earningWithoutCap
            ? `${Number(
              data.profitTracker.earningWithoutCap.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
          earningTimes: data.profitTracker?.earningTimes || "0X",

        },
        teamBusiness: {
          directBusiness: data.teamBusiness?.directBusiness
            ? `$${Number(
              data.teamBusiness.directBusiness.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
          totalTeamBusiness: data.teamBusiness?.totalTeamBusiness
            ? `$${Number(
              data.teamBusiness.totalTeamBusiness.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
          todayTeamBusiness: data.teamBusiness?.todayTeamBusiness
            ? `$${Number(
              data.teamBusiness.todayTeamBusiness.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
        },
        incomes: {
          roiIncome: data.incomes?.roiIncome
            ? `$${Number(
              data.incomes.roiIncome.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
          levelIncome: data.incomes?.referralIncome
            ? `$${Number(
              data.incomes.referralIncome.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
          totalLevelRewards: data.incomes?.totalLevelRewards
            ? `$${Number(
              data.incomes.totalLevelRewards.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
          dailyIncome: data.incomes?.dailyIncome
            ? `$${Number(
              data.incomes.dailyIncome.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
          monthlyIncome: data.incomes?.monthlyIncome
            ? `$${Number(
              data.incomes.monthlyIncome.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
        },
        transactions: {
          totalEarning: data.transactions?.totalEarning
            ? `$${Number(
              data.transactions.totalEarning.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
          totalWithdraw: data.transactions?.totalWithdraw
            ? `${Number(
              data.transactions.totalWithdraw.replace("$", "")
            ).toLocaleString()}`
            : "$0.00",
        },
        teamStats: {
          totalTeam: data.teamStats?.totalTeam || 0,
          myDirect: data.teamStats?.myDirect || 0,
          indirect: data.teamStats?.indirect || 0,
        },
        tokenOverview: {
          price: data.tokenOverview?.price || "N/A",
        },
        referralLink,
        userEmail: data.user?.email || "N/A",
        user: {
          binary_daily_cap: data.user?.binary_daily_cap || 0,
          country: data.user?.country || "N/A",
          first_name: data.user?.first_name || "Unknown",
          last_name: data.user?.last_name || "User",
          rank: data.user?.rank || "N/A",
          sponsor_id: data.user?.sponsor_id || "N/A",
          user_id: data.user?.user_id || "N/A",
          verified: data.user?.verified || false,
        },
      };
    },
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
    enabled: !isDemoMode, // Disable API call in demo mode
    onError: (err) => {
      if (err.message.includes("Invalid token")) {
        navigate("/user/login");
      }
    },
  });

  // Use demo data if demo mode is active, otherwise use API data
  const displayData = isDemoMode ? getDemoData("dashboard") : dashboardData;

  const handleCopy = () => {
    const linkToCopy = isDemoMode
      ? `${appConfig.frontendURL}/user/signup?referral=DEMO2026`
      : dashboardData.referralLink;
    navigator.clipboard.writeText(linkToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const data = useMemo(
    () => [
      ["Type", "Value"],
      [
        "Investment",
        parseFloat(
          displayData.profitTracker?.investment?.replace("$", "") || "0"
        ) || 0,
      ],
      [
        "Earning",
        parseFloat(
          displayData.profitTracker?.earning?.replace("$", "") || "0"
        ) || 0,
      ],
    ],
    [displayData.profitTracker]
  );

  const options = {
    pieHole: 0.75,
    pieStartAngle: 270,
    slices: {
      0: { color: "#4ade80" },
      1: { color: "#3cadf3" },
    },
    tooltip: { trigger: "selection" },
    legend: "none",
    backgroundColor: "transparent",
    chartArea: { width: "100%", height: "100%" },
  };


  // Parse earningTimes for button condition
  const earningTimes = displayData.profitTracker?.earningTimes || "0X";
  const parsedEarningTimes = typeof earningTimes === "string"
    ? parseFloat(earningTimes.replace("X", ""))
    : parseFloat(earningTimes);
  const shouldShowButton = earningTimes === "2.00X" ||
    (!isNaN(parsedEarningTimes) && parsedEarningTimes >= 1.98 && parsedEarningTimes <= 2.00);


  if (isLoading) {
    return (
      <div className="text-white  text-center">
        <SkeletonLoader variant="dashboard" rows={6} />
      </div>
    );
  }

  return (
    <div className="text-white p-0 overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl uppercase text-blue-700 font-bold">
            Welcome, {displayData?.userName}! Have a nice day!
          </h1>
        </div>
        <div className="flex items-center gap-4">
          {shouldShowButton && (
            <button
              className="flex animate-pulse items-center gap-2 px-4 py-2 bg-blue-500 rounded-lg transition-colors pulse-animation"
              onClick={() => navigate("/user/deposits")}
              title="Retopup & Reinvest"
              aria-label="Retopup and Reinvest"
            >
              <MdAutorenew className="w-5 h-5" />
              <span className="text-sm font-semibold">Retopup / Reinvest</span>
            </button>
          )}
          <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-lg">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-sm font-bold">
                {displayData.userName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            </div>
            <span className="text-sm">
              {displayData.userName} ({displayData.referralCode})
            </span>
          </div>
        </div>
      </div>

      {/* New Section: User Profile Details */}
      {/* <div className="theme-card-style border-gradient p-6 mb-6">
        <h3 className="text-lg font-semibold text-blue-700 mb-4">
          USER PROFILE
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span className="">First Name</span>
            <span className="font-bold">{displayData.user?.first_name || "N/A"}</span>
          </div>
          <div className="flex justify-between">
            <span className="">Last Name</span>
            <span className="font-bold">{displayData.user?.last_name || "N/A"}</span>
          </div>
          <div className="flex justify-between">
            <span className="">Email</span>
            <span className="font-bold">{displayData.userEmail || "N/A"}</span>
          </div>
          <div className="flex justify-between">
            <span className="">Country</span>
            <span className="font-bold">{displayData.user?.country || "N/A"}</span>
          </div>
          <div className="flex justify-between">
            <span className="">User ID</span>
            <span className="font-bold">{displayData.user?.user_id || "N/A"}</span>
          </div>
          <div className="flex justify-between">
            <span className="">Sponsor ID</span>
            <span className="font-bold">{displayData.user?.sponsor_id || "N/A"}</span>
          </div>
          <div className="flex justify-between">
            <span className="">Rank</span>
            <span className="font-bold">{displayData.user?.rank || "N/A"}</span>
          </div>
          <div className="flex justify-between">
            <span className="">Binary Daily Cap</span>
            <span className="font-bold">{displayData.user?.binary_daily_cap || 0}</span>
          </div>
          <div className="flex justify-between">
            <span className="">Verified</span>
            <span className="font-bold">{displayData.user?.verified ? "Yes" : "No"}</span>
          </div>
        </div>
      </div> */}

      {/* Row 1: Wallets */}
      <div className="  gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 lg:col-span-2">
          {[
            {
              title: "Total Investment",
              value: displayData.wallets?.totalInvestment || "$0.00",
              color: "bg-purple-500",
              icon: <FaDollarSign className="text-white" />,
            },

            {
              title: "Available Wallet Balance",
              value: displayData.wallets?.totalWalletBalance || "$0.00",
              color: "bg-blue-500",
              icon: <FaDollarSign className="text-white" />,
            },
            {
              title: "Total ROI",
              value: displayData.incomes?.roiIncome || "$0.00",
              color: "bg-orange-500",
              icon: <FaChartLine className="text-white" />,
            },
            {
              title: "Total Level Rewards",
              value: displayData.incomes?.totalLevelRewards || "$0.00",
              color: "bg-blue-500",
              icon: <FaBullseye className="text-white" />,
            },
            {
              title: "Total Referral Rewards",
              value: displayData.incomes?.levelIncome || "$0.00",
              color: "bg-blue-500",
              icon: <FaDollarSign className="text-white" />,
            },
            {
              title: "Total Earnings",
              value: displayData.profitTracker?.earning || "$0.00",
              color: "bg-blue-500",
              icon: <FaDollarSign className="text-white" />,
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="theme-card-style  border-gradient p-4  "
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className={`w-8 h-8 aspect-[1/1] ${item.color} rounded-full flex items-center justify-center`}
                >
                  {item.icon}
                </div>
                <span className="text-xs text-slate-800 ">{item.title}</span>
              </div>
              <div className="text-lg font-bold">{item.value}</div>
            </div>
          ))}

          {[
            {
              name: "Deposit Wallet",
              balance: displayData.wallets?.depositWallet || "0.00",
            },
            {
              name: "My Wallet",
              balance: displayData.wallets?.myWallet || "0.00",
            },
            {
              name: "Principle Wallet",
              balance: displayData.wallets?.principleWallet || "0.00",
            },
            {
              name: "URWA Wallet",
              balance: displayData.wallets?.emgtWallet || "0.00",
            },
            {
              name: "Referral Wallet",
              balance: displayData.wallets?.referralWallet || "0.00",
            },
            {
              name: "Total Withdraw",
              balance: displayData.transactions?.totalWithdraw || "0.00",
            },
          ].map((wallet, idx) => {
            return (
              <div
                key={idx}
                className="theme-card-style border-gradient p-4"
              >
                <div className="flex flex-col-reverse gap-3 justify-between">
                  <h2 className="text-sm font-semibold flex items-center gap-2">
                    <FaWallet className="text-blue-700" />
                    {wallet.name}
                  </h2>
                  <span className="text-xs text-slate-800">
                    Wallet {idx + 1}
                  </span>
                </div>

                {wallet.name === "URWA Wallet" ? (
                  <div className="text-sm break-words   text-secondary">
                    {wallet.balance.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })}

                    <span className="text-xs text-gray-400 ml-1">
                      ($
                      {(
                        Number(wallet.balance || 0) *
                        Number(displayData.tokenOverview?.price || 0)
                      ).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}
                      )
                    </span>
                  </div>
                ) : (
                  <div className="text-sm break-words text-secondary">
                    ${" "}
                    {wallet.balance.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* <Wallets /> */}
        </div>

        {/* <div className="lg:col-span-1 ">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: true }}
            loop={true}
            className="h-full  "
          >
          
            <SwiperSlide>
              <img
                src={banner1}
                className="w-full h-full object-contain rounded-md"
                alt="Event Slide 1"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={banner2}
                className="w-full h-full object-contain rounded-md"
                alt="Event Slide 2"
              />
            </SwiperSlide>
          </Swiper>
        </div> */}
      </div>

      {/* Row 2: Referral + Incomes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="theme-card-style border-gradient p-6">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-blue-700 mb-2">
              TOTAL INCOMES
            </h3>
            <p className="text-sm leading-tight  ">
              Track your overall earnings in one place. Get a clear view of your
              ROI, Level Income, and Referral Income instantly.
            </p>
          </div>
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-44 h-44 bg-gradient-to-br from-blue-700 to-secondary rounded-full flex items-center justify-center">
                <GiTakeMyMoney className="h-20 w-20 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold">%</span>
              </div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            {[
              {
                label: "ROI Income",
                value: displayData.incomes?.roiIncome || "$0.00",
              },
              {
                label: "Level Income",
                value: displayData.incomes?.totalLevelRewards || "$0.00",
              },
              {
                label: "Referral Income",
                value: displayData.incomes?.levelIncome || "$0.00",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span className="">{item.label}</span>
                <span className="font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="theme-card-style border-gradient p-6">
            <div
              className={`w-8 h-8 bg-blue-500 mb-3 rounded-full flex items-center justify-center`}
            >
              <FaUsers  className="text-white" />
            </div>
            <h3 className="text-lg font-semibold text-blue-700 mb-4">
              REFERRAL LINK
            </h3>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 bg-slate-700 rounded-lg p-3">
              <input
                type="text"
                value={isDemoMode ? `${appConfig.frontendURL}/user/signup?referral=DEMO2026` : displayData.referralLink}
                readOnly
                className="flex-1 bg-transparent text-blue-300 text-sm outline-none w-full sm:w-auto"
              />
              <button
                onClick={handleCopy}
                className="bg-blue-400 mt-3 sm:mt-0 hover:bg-blue-600 px-4 py-1 rounded text-sm transition-colors"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          <div className="theme-card-style border-gradient p-6">
            <h3 className="text-lg font-semibold text-blue-700 mb-4">
              TEAM BUSINESS OVERVIEW
            </h3>
            <div className="space-y-4">
              {[
                {
                  text: "Direct Business",
                  value: displayData.teamBusiness?.directBusiness || "$0.00",
                },
                {
                  text: "Total Team Business",
                  value:
                    displayData.teamBusiness?.totalTeamBusiness || "$0.00",
                },
                {
                  text: "Today Team Business",
                  value:
                    displayData.teamBusiness?.todayTeamBusiness || "$0.00",
                },
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                      <FaUsers className="w-3 h-3" />
                    </div>
                    <span className="text-sm">{item.text}</span>
                  </div>
                  <span className="font-bold text-sm">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="theme-card-style border-gradient p-6">
          <h3 className="text-lg font-semibold text-blue-700 mb-4">
            PROFIT TRACKER
          </h3>
          <div className="space-y-2 text-sm">
            {[
              {
                label: "Investment",
                value: displayData.profitTracker?.investment || "$0.00",
              },
              {
                label: "Total Earnings",
                value: displayData.profitTracker?.earning || "$0.00",
              },
              {
                label: "ROI + Level",
                value: displayData.profitTracker?.earningWithoutCap || "$0.00",
              },
              {
                label: "Earnings Times",
                value: displayData.profitTracker?.earningTimes || "$0.00",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span className="">{item.label}</span>
                <span className="font-bold">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="flex mt-10 justify-center mb-4">
            <div className="relative w-44 h-44 rounded-full">
              <Chart
                chartType="PieChart"
                data={data}
                options={options}
                width="176px"
                height="176px"
                loader={<div className="text-white">Loading chart...</div>}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-700 to-secondary rounded-full flex items-center justify-center">
                  <GiProfit className="text-white w-10 h-10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Team + Investment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        <div className="theme-card-style border-gradient p-6 flex flex-col justify-center text-center">
          <div
            className={`w-full mb-4 h-14 mx-auto bg-gradient-to-br from-blue-500 to-secondary rounded-md flex items-center justify-center`}
          >
            <TbPigMoney className="text-2xl text-white " />
          </div>
          <h3 className="text-lg font-semibold text-blue-700 mb-4">
            INVESTMENT OVERVIEW
          </h3>
          <p className="text-sm text-slate-400">Total Investment</p>
          <p className="text-2xl font-bold">
            {displayData.wallets?.totalInvestment || "$0.00"}
          </p>
        </div>

        <div className="theme-card-style border-gradient p-6 flex flex-col justify-center">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="space-y-4">
              <div
                className={`w-full h-14 mx-auto bg-gradient-to-br from-blue-500 to-secondary rounded-md flex items-center justify-center`}
              >
                <MdOutlineCalendarMonth className="text-2xl text-white" />
              </div>
              <p className="text-sm text-slate-400">Monthly ROI Income</p>
              <p className="text-xl font-bold">
                {displayData.incomes?.monthlyIncome || "$0.00"}
              </p>
            </div>
            <div className="space-y-4">
              <div
                className={`w-full h-14 mx-auto bg-gradient-to-br from-blue-500 to-secondary rounded-md flex items-center justify-center`}
              >
                <IoTodayOutline className="text-2xl text-white" />
              </div>
              <p className="text-sm text-slate-400">Daily ROI Income</p>
              <p className="text-xl font-bold">
                {displayData.incomes?.dailyIncome || "$0.00"}
              </p>
            </div>
          </div>
        </div>

        <div className=" md:col-span-1 ">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: true }}
            loop={true}
            className="h-full  "
          >
            <SwiperSlide>
              <img
                src={banner1}
                className="w-full h-full object-contain rounded-md"
                alt="Event Slide 1"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={banner2}
                className="w-full h-full object-contain rounded-md"
                alt="Event Slide 2"
              />
            </SwiperSlide>
          </Swiper>
        </div>

        {/* <div className="md:col-span-2 bg-[#12212154] backdrop-blur-xl border-gradient p-6 border border-slate-700 shadow-md shadow-slate-800/50 text-center">
          <h3 className="text-lg font-semibold text-blue-700 mb-4">TRANSACTIONS</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className={`w-14 mb-4 h-14 mx-auto bg-gradient-to-br from-cyan-500 to-secondary rounded-full flex items-center justify-center`}>
                <GrMoney className="text-2xl" />
              </div>
              <p className="text-slate-400 text-sm">Total Earning</p>
              <p className="text-3xl font-bold">{dashboardData.transactions?.totalEarning || "$0.00"}</p>
            </div>
            <div>
              <div className={`w-14 mb-4 h-14 mx-auto bg-gradient-to-br from-cyan-500 to-secondary rounded-full flex items-center justify-center`}>
                <PiHandWithdrawDuotone className="text-2xl" />
              </div>
              <p className="text-slate-400 text-sm">Total Withdraw</p>
              <p className="text-3xl font-bold">{dashboardData.transactions?.totalWithdraw || "$0.00"}</p>
            </div>
          </div>
        </div> */}
      </div>

      {/* Row 4: Team Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-6 text-center">
        {[
          {
            title: "Total Team",
            value: displayData.teamStats?.totalTeam || 0,
            icon: <FaPeopleGroup className="text-2xl text-white" />,
          },
          {
            title: "My Direct",
            value: displayData.teamStats?.myDirect || 0,
            icon: <BsMicrosoftTeams className="text-2xl text-white" />,
          },
          {
            title: "Indirect",
            value: displayData.teamStats?.indirect || 0,
            icon: <FaPeopleArrows className="text-2xl text-white" />,
          },
        ].map((label, idx) => (
          <div
            key={idx}
            className="theme-card-style border-gradient p-6"
          >
            <div
              className={`w-14 mb-4 h-14 mx-auto bg-gradient-to-br from-purple-500 to-secondary rounded-xl flex items-center justify-center`}
            >
              {label.icon}
            </div>
            <div className="text-3xl font-bold mb-2">{label.value}</div>
            <p className="text-sm text-slate-400">{label.title}</p>
          </div>
        ))}

        <div className="theme-card-style border-gradient lg:col-span-2 p-6 text-center">
          <h3 className="text-lg font-semibold text-blue-700 mb-4">
             TOKEN OVERVIEW
          </h3>
          <div className="flex items-center justify-center mx-auto mb-3">
            <img src={logoicon} className="w-10" alt="Token Logo" />
          </div>
          <p className="text-lg font-bold mb-1">Urban RWA Token Price</p>
          <p className="text-white text-sm">
            1 URWA = USDT {displayData.tokenOverview?.price || "0"}
          </p>
        </div>
      </div>

      {/* Row 5: Announcements + Level Achievement */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        <div className="relative theme-card-style border-gradient lg:col-span-2 p-6">
          <div className="absolute right-0 top-0">
            <BiSolidOffer className="text-[6rem] text-blue-500" />
          </div>
          <div className="flex items-center gap-4">
            <div
              className={`w-14 mb-4 h-14 glow-text bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center`}
            >
              <GrAnnounce className="text-2xl" />
            </div>
            <h3 className="text-lg font-semibold glow-text text-blue-700 mb-4">
              LATEST ANNOUNCEMENT
            </h3>
          </div>
          <h4 className="text-xl   font-bold mb-4">
            Empowering Decentralized Income with Urban RWA
          </h4>
          <p className="   text-sm leading-relaxed">
            Urban RWA Project is a next-gen blockchain-based MLM (Multi-Level
            Marketing) platform designed to empower individuals with a
            decentralized, secure, and transparent income model.
          </p>
        </div>
        <div className="theme-card-style border-gradient p-6 text-center">
          <h3 className="text-lg font-semibold text-blue-700 mb-4">
            LEVEL ACHIEVEMENT
          </h3>
          <div className="text-yellow-500 font-bold mb-2">
            {displayData.wallets?.latestLevelRank || "N/A"}
          </div>
          <button
            className="bg-secondary hover:bg-blue-700 text-white py-2 px-4 rounded text-sm"
            onClick={() => navigate("/user/lavel-income-report")}
          >
            View Report
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;