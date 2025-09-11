import { positionLocal } from "three/tsl";


const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
  {
    name: "Itch.io",
    link: "https://itch.io/profile/krutarth234",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Mechanics", imgPath: "/images/1.svg" },
  { text: "Designs", imgPath: "/images/design.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Mechanics", imgPath: "/images/1.svg" },
  { text: "Designs", imgPath: "/images/design.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 1, suffix: "+", label: "Game Jam Projects" },       // Number of games you've made
  { value: 5, suffix: "+", label: "Programming Languages" },  // Skills in coding
  { value: 4, suffix: "+", label: "Playable Demos" },         // Completed playable prototypes
  { value: 90, suffix: "%", label: "Skills Mastery Level" },  // Self-assessed proficiency
];

//games screenshots
const logoIconsList = [
  {
    imgPath: "/images/logos/S1.png",
  },
  {
    imgPath: "/images/logos/S2.png",
  },
  {
    imgPath: "/images/logos/S3.png",
  },
  {
    imgPath: "/images/logos/S4.png",
  },
  {
    imgPath: "/images/logos/S5.png",
  },
  {
    imgPath: "/images/logos/S6.png",
  },
  {
    imgPath: "/images/logos/S7.png",
  },
  {
    imgPath: "/images/logos/S8.png",
  },
  {
    imgPath: "/images/logos/S9.png",
  },
  {
    imgPath: "/images/logos/S10.png",
  },
  {
    imgPath: "/images/logos/S11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/fairy-wand.svg",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/knot.svg",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/falling-blob.svg",
    title: "On-Time Delivery",
    desc: "Making sure games are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "Unreal Engine Developer",
    modelPath: "/models/unreallogo.glb",
    scale: 0.010,
    rotation: [0, 0, 0],
  },
  {
    name: "OpenGL Developer",
    modelPath: "/models/opengl_logo.glb",
    scale: 3,
    rotation: [0, 0, 0],
  },
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Unity Developer",
    modelPath: "/models/unity.glb",
    scale: 0.75,
    rotation: [Math.PI / 8, -Math.PI / 4, -Math.PI / 8],
  },
  {
    name: "Console Developer",
    modelPath: "/models/xbox_logo.glb",
    scale: 1.5,
    rotation: [Math.PI / 4, -Math.PI / 4, -Math.PI / 4],
  },
];

const expCards = [
  {
    review: "At Broken Bridge Studios, Krutarth showcased exceptional skills in game development, contributing significantly to our projects with his creativity and technical expertise.",
    imgPath: "/images/O_LOGO.png",
    logoPath: "/images/OctoCrossSticker.png",
    title: "Game Programming Intern",
    date: "January 2025 - April 2025",
    responsibilities: [
      "Designed the main bridge layout and goal positions for the objects.",
      "Implemented camera to track motion in Unity3D engine.",
      "Collaborated closely with game designers and artists to achieve desired result in the whole development cycle.",
      "Intergrated sound effects and background music systems in the game.",
    ],
  },
  
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Nihar Trivedi",
    mentions: "@nihartrivedi",
    review:
      "Krutarth demonstrates exceptional skill in both Unity and Unreal Engine. His ability to program animations for different systems make him a reliable and innovative game developer.",
    imgPath: "/images/nihar2.png",
  },
  /*
  {
    name: "Heiko Ihde",
    mentions: "@HeikoIhde",
    review:
      "Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/heiko.png",
  },
  */
  {
    name: "Malhar Raval",
    mentions: "@malharaval",
    review:
      "Cheering ever since he created his first game, Krutarth has progressed into a skilled game developer and his dedication to learning and improving his craft is truly commendable.",   
    imgPath: "/images/malhxr1.png",
  },
  
  {
    name: "Aniket Pithadia",
    mentions: "@aniketpithadia",
    review:
      "Adrian was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: "/images/aniket.png",
  },
  
  // {
  //   name: "Alex Richards",
  //   mentions: "@alexrichards",
  //   review:
  //     "Krutarth is my student, and I have seen him grow from a beginner into a proficient game developer. He has shown great dedication to learning my subject and consistently excels in my classes.",
  //   imgPath: "/images/alexrichard2.png",
    
  // },
  /*
  {
    name: "Deep Kansagra",
    mentions: "@deepkansagra",
    review:
      "Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/deep.png",
  },
  */
];

const socialImgs = [
  {
    name: "insta",
    imgPath: "/images/insta.png",
    link: "https://www.instagram.com/krut4rth.trivedi/"
  },
  {
    name: "github",
    imgPath: "/images/github.png",
    link: "https://github.com/krutarth234"
  },
  {
    name: "x",
    imgPath: "/images/x.png",
    link: "https://x.com/krut4rthtrivedi",
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
    link: "https://www.linkedin.com/in/krutarth-trivedi-3d/",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
