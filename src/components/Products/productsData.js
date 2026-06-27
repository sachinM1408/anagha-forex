import {
  FaMoneyBillWave,
  FaCreditCard,
  FaPlaneDeparture,
  FaGlobeAsia,
  FaGraduationCap,
  FaBuilding,
} from "react-icons/fa";
{/*}
import currencyExchangeImg from "../assets/images/products/currency-exchange.jpg";
import travelCardImg from "../assets/images/products/travel-card.jpg";
import travelSupportImg from "../assets/images/products/travel-support.jpg";
import moneyTransferImg from "../assets/images/products/money-transfer.jpg";
import studentForexImg from "../assets/images/products/student-forex.jpg";
import corporateForexImg from "../assets/images/products/corporate-forex.jpg";
*/}


const productsData = [
  {
    id: 1,
    icon: FaMoneyBillWave,
    title: "Foreign Currency Exchange",
    description:
      "Buy and sell major international currencies at competitive exchange rates with complete transparency and reliable service.",
    features: [
      "Buy Foreign Currency",
      "Sell Foreign Currency",
      "20+ Major Currencies",
      "Competitive Exchange Rates",
    ],
  },

  {
    id: 2,
    icon: FaCreditCard,
    title: "Forex Travel Card",
    description:
      "A secure and convenient prepaid travel card that allows you to carry multiple currencies while travelling abroad.",
    features: [
      "Multi-Currency Card",
      "Worldwide Acceptance",
      "Easy Reload Facility",
      "Secure Cashless Payments",
    ],
  },

  {
    id: 3,
    icon: FaPlaneDeparture,
    title: "Travel Support",
    description:
      "Complete travel assistance including forex guidance, documentation support, and destination-specific information.",
    features: [
      "Travel Consultation",
      "Documentation Support",
      "Forex Planning",
      "Customer Assistance",
    ],
  },

  {
    id: 4,
    icon: FaGlobeAsia,
    title: "International Money Transfer",
    description:
      "Fast, secure, and compliant overseas money transfers for education, business, medical, and family requirements.",
    features: [
      "Education Transfers",
      "Medical Expenses",
      "Business Payments",
      "Family Maintenance",
    ],
  },

  {
    id: 5,
    icon: FaGraduationCap,
    title: "Student Forex",
    description:
      "Special forex solutions designed for students studying abroad with seamless tuition fee and living expense transfers.",
    features: [
      "Tuition Fee Payments",
      "Living Expenses",
      "University Transfers",
      "Student Guidance",
    ],
  },

  {
    id: 6,
    icon: FaBuilding,
    title: "Corporate Forex",
    description:
      "Tailored foreign exchange services for businesses, importers, exporters, and corporate travel requirements.",
    features: [
      "Import Payments",
      "Export Transactions",
      "Business Travel",
      "Corporate Support",
    ],
  },
];

export default productsData;