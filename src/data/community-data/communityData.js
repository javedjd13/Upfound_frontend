// Community data for dropdowns or selection menus
import user from "../../assets/userIcon2.jpg";
import userLogo from "../../assets/user_logo.jpg";
import postImg from "../../assets/post-img.png";
import logoFall from "../../assets/profile.png";

export const communities = [
  { label: "Fintech", value: "FINTECH" },
  { label: "Healthtech", value: "HEALTHTECH" },
  { label: "AgriTech", value: "AGRITECH" },
  { label: "D2C / E-commerce", value: "D2C_ECOMMERCE" },
  { label: "Edtech", value: "EDTECH" },
  { label: "AI/ML & Deep Tech", value: "AI_ML_DEEPTECH" },
  { label: "HR Tech", value: "HR_TECH" },
  { label: "Creator Economy", value: "CREATOR_ECONOMY" },
  { label: "Climate Tech", value: "CLIMATE_TECH" },
  { label: "SaaS", value: "SAAS" },
  { label: "Web3 & Blockchain", value: "WEB3_BLOCKCHAIN" },
  { label: "Other Domains", value: "OTHER_DOMAINS" },
  { label: "Bangalore Startups", value: "BANGALORE_STARTUPS" },
  { label: "Pune Startups", value: "PUNE_STARTUPS" },
  { label: "Delhi NCR Startups", value: "DELHI_NCR_STARTUPS" },
  { label: "Tier-2 City Startups", value: "TIER2_CITY_STARTUPS" },
  { label: "Remote Global Startups", value: "REMOTE_GLOBAL_STARTUPS" },
  { label: "AskUp", value: "ASKUP" },
  { label: "Idea2Go", value: "IDEA2GO" },
  { label: "StartFirst", value: "STARTFIRST" },
  { label: "ProofZone", value: "PROOFZONE" },
  { label: "BuildCore", value: "BUILDCORE" },
  { label: "ScaleMode", value: "SCALEMODE" },
  { label: "PitchPlay", value: "PITCHPLAY" },
];

// Sample user and post images (replace with actual image imports or URLs)
export const postsData = {
  Popular: [
    {
      id: 1,
      title: "Popular Post 1",
      name: "Dhruva M",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 240,
      comments: 150,
      tag: `#jobopening #frontenddeveloper"`,

      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 2,
      title: "Popular Post 2",
      name: "Anonymous User",

      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 180,
      tag: `#jobopening #frontenddeveloper"`,

      comments: 90,
      user: logoFall,
      post_img: postImg,
      share: 6,
    },
    {
      id: 3,
      title: "Popular Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      tag: `#jobopening #frontenddeveloper"`,
      likes: 180,
      comments: 90,
      user: userLogo,
      post_img: postImg,
      share: 6,
    },
    {
      id: 4,
      title: "Popular Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 180,
      comments: 90,
      tag: `#jobopening #frontenddeveloper"`,

      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 5,
      title: "Popular Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 180,
      comments: 90,
      tag: `#jobopening #frontenddeveloper"`,

      user: userLogo,
      post_img: postImg,
      share: 6,
    },
  ],
  New: [
    {
      id: 6,
      title: "New Post 1",
      name: "John Doe",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 120,
      tag: `#jobopening #frontenddeveloper"`,

      comments: 60,
      user: user,
      post_img: postImg,
      share: 6,
    },
    {
      id: 7,
      title: "New Post 2",
      name: "Joseph",
      designation: "Hiring specialist | Marketing | Hiring Manager | Tech",
      desc: `"Exciting Opportunity for a Frontend Developer!

       We're looking for a talented Frontend Developer to join our team! As a Frontend Developer, you'll be responsible for building responsive, user-friendly, and visually appealing web applications.Interested candidates send your cv!`,
      likes: 90,
      tag: `#jobopening #frontenddeveloper"`,

      comments: 40,
      user: userLogo,
      post_img: postImg,
      share: 6,
    },
  ],
};

