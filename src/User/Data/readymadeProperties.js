import one from "../../assets/userImages/images/invest plan/1.png";
import two from "../../assets/userImages/images/invest plan/2.jpg";

export const READYMADES = [
  {
    id: "1",
    title: "Green Hill Tbilisi",
    location: "Georgia, Missouri, St. Louis, 7751 Mallard Dr",

    stats: {
      beds: 2,
      baths: 1,
      area: "74 m²",
      listed: "12.124",
    },

    description: `A beautiful 2 bed 1 bath home that was recently remodeled from head to toe! This house sits on a large corner lot with tons of privacy. Neighbors to one side or the rear of the property! Located just 1 block from a community park. Beautiful, hardwood floors throughout. Recessed lighting throughout. Well designed, open floor plan. Gorgeous kitchen has been expanded and offers brand new white cabinets, granite countertops and stainless steel appliances. The spacious bedrooms have new light fixtures and wire closet organizers to help organize. The bathroom is bright and practically all brand new. Property is currently occupied and rented through October 2024.`,

    amenities: [
      "Air Conditioning",
      "Parking",
      "Garden",
      "Security System",
      "Modern Kitchen",
      "Hardwood Floors",
      "Open Floor Plan",
      "Near Park",
    ],

    documents: [
      { title: "Property Deed", type: "PDF Document", url: "/docs/property-deed.pdf" },
      { title: "Title Insurance", type: "PDF Document", url: "/docs/title-insurance.pdf" },
      { title: "Property Inspection Report", type: "PDF Document", url: "/docs/inspection-report.pdf" },
      { title: "Rental Agreement", type: "PDF Document", url: "/docs/rental-agreement.pdf" },
      { title: "Financial Projections", type: "PDF Document", url: "/docs/financial-projections.pdf" },
    ],

    locationInfo: {
      address: "Georgia, Missouri, St. Louis, 7751 Mallard Dr",
    },

    financials: {
      metrics: {
        annualYield: 12.0,
        rentalIncome: 1.1,
        valueGrowth: 2.0,
      },
      breakdown: [
        { label: "APR Rating", value: 35, max: 50 },
        { label: "Security", value: 60, max: 70 },
        { label: "Token Price", value: 99, max: 100 },
        { label: "Popularity", value: 23, max: 30 },
        { label: "Value Growth", value: 10, max: 20 },
        { label: "Location", value: 90, max: 100 },
      ],
    },

    // MAIN IMAGE + GALLERY
    image: one,
    gallery: [one, two, one, two],

    // TOP SUMMARY
    propertyValue: 1254682,
    tokenPrice: 11,           // Price per token
    minInvestment: 1,         // Minimum slots you can buy
    availableTokens: 147,     // Current available slots
    totalSlots: 300,          // Total slots
    tokensPerSlot: 1000,      // Tokens per slot
    pricePerSlot: 10000,      // Price per slot
    tokenValue: 12.50,        // Value per token
    slotselect: 0,            // Slots selected by user
    quickSlots: [1, 5, 10, 20],

    // CALCULATOR
    defaultInvestment: 1,
    monthlyIncome: 0.12,
    annualIncome: 1.45,

    // RISK
    riskLevel: "Medium Risk",

    // PARTNER
    partner: {
      name: "Landshare",
      verified: true,
    },
  },
];
