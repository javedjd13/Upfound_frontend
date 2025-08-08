// import Home from '../assets/icons/home.svg';
// import Community from "../assets/icons/community.svg";
// import Company from "../assets/icons/company.svg";
// import Jobs from "../assets/icons/jobs.svg";
// import Notification from "../assets/icons/notification-black.svg";
// import Message from "../assets/icons/message-black.svg";


import { HiMiniBuildingOffice2 } from "react-icons/hi2";
import { IoPeopleSharp, IoBookmark, IoNotifications, IoShieldCheckmarkSharp, IoSettingsSharp } from "react-icons/io5";
import { MdOutlineWork, MdSpaceDashboard } from "react-icons/md";
import { BiSolidHomeCircle } from "react-icons/bi";
import { FaUserCircle } from "react-icons/fa";


export const adminSidebarData = [
  {
    title: "Home",
    path: "/admin/dashboard",
    valueMatch: ["/admin/dashboard"],
    icon: BiSolidHomeCircle,
    dropdown: []
  },
  {
    title: "User Management",
    path: "/admin/user-management/job-seekers",
    valueMatch: [
      "/admin/user-management",
      "/admin/user-management/job-seekers",
      "/admin/user-management/founders-recruiters",
      "/admin/user-management/community-users"
    ],
    icon: IoPeopleSharp,
    dropdown: [
      {
        title: "Job Seekers",
        path: "/admin/user-management/job-seekers"
      },
      {
        title: "Founders/Recruiters",
        path: "/admin/user-management/founders-recruiters"
      },
      {
        title: "Community Users",
        path: "/admin/user-management/community-users"
      }
    ]
  },
  {
    title: "Job Management",
    path: "/admin/job-management",
    valueMatch: ["/admin/job-management"],
    icon: MdOutlineWork,
    dropdown: []
  },
  {
    title: "Community Moderation",
    path: "/admin/community-moderation",
    valueMatch: ["/admin/community-moderation"],
    icon: MdSpaceDashboard,
    dropdown: []
  },
  {
    title: "Notifications",
    path: "/admin/notifications",
    valueMatch: ["/admin/notifications"],
    icon: IoNotifications,
    dropdown: []
  },
  {
    title: "Security and abuse",
    path: "/admin/security",
    valueMatch: ["/admin/security"],
    icon: IoShieldCheckmarkSharp,
    dropdown: []
  },
  {
    title: "Settings",
    path: "/admin/settings",
    valueMatch: ["/admin/settings"],
    icon: IoSettingsSharp,
    dropdown: []
  },
  {
    title: "Profile",
    path: "/admin/profile",
    valueMatch: ["/admin/profile"],
    icon: FaUserCircle,
    dropdown: []
  }
];

export const jobseekerSidebarData = [
  {
    title: "Home",
    path: "/",
    valueMatch: ["/"],
    icon: BiSolidHomeCircle,
    dropdown: [
      // {
      //   title: "Home1",
      //   path: "/",
      // },
    ],
  },
  {
    title: "Community",
    path: "/community",
    valueMatch: ["/community"],
    icon: IoPeopleSharp,
    dropdown: [
      // {
      //   title: "community1",
      //   path: "/community",
      // },
      // {
      //   title: "community2",
      //   path: "/community",
      // },
      {
        title: "Fintech",
        path: "/community/fintech",
      },
      {
        title: "Healthtech",
        path: "/community/healthtech",
      },
      {
        title: "AgriTech",
        path: "/community/agritech",
      },
      {
        title: "D2C / E-commerce",
        path: "/community/d2c-ecommerce",
      },
      {
        title: "Edtech",
        path: "/community/edtech",
      },
      {
        title: "AI/ML & Deep Tech",
        path: "/community/ai-ml-deeptech",
      },
      {
        title: "HR Tech",
        path: "/community/hrtech",
      },
      {
        title: "Creator Economy",
        path: "/community/creator-economy",
      },
      {
        title: "Climate Tech",
        path: "/community/climate-tech",
      },
      {
        title: "SaaS",
        path: "/community/saas",
      },
      {
        title: "Web3 & Blockchain",
        path: "/community/web3-blockchain",
      },
      {
        title: "Other Domains",
        path: "/community/other-domains",
      }

    ],
  },
  {
    title: "Companies",
    path: "/startups",
    valueMatch: ["/startups"],
    icon: HiMiniBuildingOffice2,
    dropdown: [
      // {
      //   title: "company1",
      //   path: "/companies",
      // },
      // {
      //   title: "company2",
      //   path: "/companies",
      // },
    ],
  },
  {
    title: "Jobs",
    path: "/jobs/popular",
    valueMatch: [
      "/jobs/popular",
      "/jobs/new",
      "/jobs/based_profile",
    ],
    icon: MdOutlineWork,
    dropdown: [
      // {
      //   title: "job1",
      //   path: "/jobs",
      // },
      // {
      //   title: "job2",
      //   path: "/jobs",
      // },
    ],
  },
  {
    title: "My Applications",
    path: "/my-applications",
    valueMatch: ["/my-applications"],
    icon: IoBookmark,
    dropdown: [
      // {
      //   title: "my-applications1",
      //   path: "/my-applications1",
      // },
      // {
      //   title: "my-applications2",
      //   path: "/my-applications2",
      // },
    ],
  },
  // {
  //   title: "Notifications",
  //   path: "/notifications",
  //   valueMatch: ["/notifications"],
  //   icon: IoNotifications,
  //   dropdown: [
  //     {
  //       title: "notification1",
  //       path: "/notifications",
  //     },
  //     {
  //       title: "notification2",
  //       path: "/notifications",
  //     },
  //   ],
  // },
  // {
  //   title: "Messages",
  //   path: "/messages",
  //   valueMatch: ["/messages"],
  //   icon: BiSolidMessageMinus,
  //   dropdown: [
  //     {
  //       title: "message1",
  //       path: "/messages",
  //     },
  //     {
  //       title: "message2",
  //       path: "/messages",
  //     },
  //   ],
  // },
];

export const recruiterSidebarData = [
  {
    title: "Home",
    path: "/",
    valueMatch: ["/"],
    icon: BiSolidHomeCircle,
    dropdown: [
      // {
      //   title: "Home1",
      //   path: "/",
      // },
    ],
  },

  {
    title: "Dashboard",
    path: "/dashboard/your-profile",
    valueMatch: [
      "/dashboard/your-profile",
      "/dashboard/team-details",
      "/dashboard/manage-posted-jobs",
      "/dashboard/post-jobs",
      "/dashboard/candidate-database",
    ],
    icon: MdSpaceDashboard,
    dropdown: [
      // {
      //   title: "Dashboard1",
      //   path: "/dashboard1",
      // },
    ],
  },
  {
    title: "Your Start Up",
    path: "/your-startup",
    valueMatch: ["/your-startup", ,],
    icon: HiMiniBuildingOffice2,
    dropdown: [
      // {
      //   title: "your-startup1",
      //   path: "/your-startup1",
      // },
      // {
      //   title: "your-startup2",
      //   path: "/your-startup2",
      // },
    ],
  },
  {
    title: "Community",
    path: "/community",
    valueMatch: ["/community"],
    icon: IoPeopleSharp,
    dropdown: [
      // {
      //   title: "community1",
      //   path: "/community",
      // },
      // {
      //   title: "community2",
      //   path: "/community",
      // },
    ],
  },

  {
    title: "Job Center",
    path: "/dashboard/manage-posted-jobs",
    valueMatch: ["/dashboard/manage-posted-jobs"],
    icon: MdOutlineWork,
    dropdown: [
      // {
      //   title: "job-center1",
      //   path: "/job-center1",
      // },
      // {
      //   title: "job-center2",
      //   path: "/job-center2",
      // },
    ],
  },
  // {
  //   title: "Notifications",
  //   path: "/notifications",
  //   valueMatch: ["/notifications"],
  //   icon: IoNotifications,
  //   dropdown: [
  //     {
  //       title: "notification1",
  //       path: "/notifications",
  //     },
  //     {
  //       title: "notification2",
  //       path: "/notifications",
  //     },
  //   ],
  // },
  // {
  //   title: "Messages",
  //   path: "/messages",
  //   valueMatch: ["/messages"],
  //   icon: BiSolidMessageMinus,
  //   dropdown: [
  //     {
  //       title: "message1",
  //       path: "/messages",
  //     },
  //     {
  //       title: "message2",
  //       path: "/messages",
  //     },
  //   ],
  // },
];


