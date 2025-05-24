import Home from '../assets/icons/home.svg';
import Community from "../assets/icons/community.svg";
import Company from "../assets/icons/company.svg";
import Jobs from "../assets/icons/jobs.svg";
import Notification from "../assets/icons/notification-black.svg";
import Message from "../assets/icons/message-black.svg";

import { BiSolidHomeCircle } from "react-icons/bi";

import { HiMiniBuildingOffice2 } from "react-icons/hi2";
import { IoPeopleSharp } from "react-icons/io5";
import { MdOutlineWork } from "react-icons/md";
import { IoNotifications } from "react-icons/io5";
import { BiSolidMessageMinus } from "react-icons/bi";

export const sidebarData = [
  {
    title: "Home",
    path: "/",
    icon: BiSolidHomeCircle,
    dropdown: [
      {
        title: "Home1",
        path: "/home1",
      },
    ],
  },
  {
    title: "Community",
    path: "/community",
    icon: IoPeopleSharp,
    dropdown: [
      {
        title: "community1",
        path: "/",
      },
      {
        title: "community2",
        path: "/",
      },
    ],
  },
  {
    title: "Companies",
    path: "/companies",
    icon: HiMiniBuildingOffice2,
    dropdown: [
      {
        title: "company1",
        path: "/",
      },
      {
        title: "company2",
        path: "/",
      },
    ],
  },
  {
    title: "Jobs",
    path: "/jobs",
    icon: MdOutlineWork,
    dropdown: [
      {
        title: "job1",
        path: "/",
      },
      {
        title: "job2",
        path: "/",
      },
    ],
  },
  {
    title: "Notifications",
    path: "/notifications",
    icon: IoNotifications,
    dropdown: [
      {
        title: "notification1",
        path: "/",
      },
      {
        title: "notification2",
        path: "/",
      },
    ],
  },
  {
    title: "Messages",
    path: "/messages",
    icon: BiSolidMessageMinus,
    dropdown: [
      {
        title: "message1",
        path: "/",
      },
      {
        title: "message2",
        path: "/",
      },
    ],
  },
];