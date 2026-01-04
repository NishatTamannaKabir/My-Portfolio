/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Nishat Tamanna Kabir",
  title: "Hi all, I'm Nishat",
  subTitle: emoji(
    "A passionate Web Developer 🚀"
  ),
  resumeLink:
    "https://drive.google.com/file/d/1tXHsjLWqa9IUVeKKXd5R6tkRDm9UpLih/view?usp=drivesdk", // Set to empty to hide the button
  displayGreeting: true, // Set false to hide this section, defaults to true
 
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/NishatTamannaKabir ",
  linkedin: "https://www.linkedin.com/in/nishat-tamanna-kabir ",
  gmail: "nishtamannakabir@gmail.com ",
 instagram: "https://www.instagram.com/niiishaaaat?igsh=MXU3bHI4bWxkNmtmeg==",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "AN ASPIRING FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  
   skills: [
    emoji("⚡ Build responsive web interfaces using HTML, CSS, and JavaScript"),
    emoji("⚡ Develop dynamic and interactive web pages"),
    emoji("⚡ Write clean and maintainable code using Java and C"),
    emoji("⚡ Use Git and GitHub for version control")
   ],
  

  softwareSkills: [
  {
    skillName: "C",
    fontAwesomeClassname: "fas fa-code"
  },
  {
    skillName: "Java",
    fontAwesomeClassname: "fas fa-coffee"
  },
  {
    skillName: "Python (Basics)",
    fontAwesomeClassname: "fab fa-python"
  },
  {
    skillName: "HTML5",
    fontAwesomeClassname: "fab fa-html5"
  },
  {
    skillName: "CSS3",
    fontAwesomeClassname: "fab fa-css3-alt"
  },
  {
    skillName: "JavaScript",
    fontAwesomeClassname: "fab fa-js"
  },
  {
    skillName: "MySQL",
    fontAwesomeClassname: "fas fa-database"
  },
  {
    skillName: "Git",
    fontAwesomeClassname: "fab fa-git-alt"
  },
  {
    skillName: "GitHub",
    fontAwesomeClassname: "fab fa-github"
  },
  {
    skillName: "VS Code",
    fontAwesomeClassname: "fas fa-code"
  }
],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Dr. Sudhir Chandra Sur Institute of Technology and Sports Complex",
      logo: require("./assets/images/surtechlogo.png"),
      subHeader: "BTech in Computer Science and Engineering",
      duration: "2022 - 2026",
      
      
    },
    {
      schoolName: "Mansur Habibullah Memorial School",
      logo: require("./assets/images/mhmslogo.png"),
      subHeader: "ISC (class XII)",
      duration: "2021",
      desc: "Percentage: 86%",
      descBullets: ["Science stream with Mathematics"]
    },
     {
      schoolName: "Mansur Habibullah Memorial School",
      logo: require("./assets/images/mhmslogo.png"),
      subHeader: "ICSE (class X)",
      duration: "2019",
      desc: "Percentage: 81.4%",
      
    },
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend (HTML, CSS, JavaScript)", //Insert stack or technology you have experience in
      progressPercentage: "65%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Programming (C, JAVA, Python)",
      progressPercentage: "40%"
    },
    {
      Stack: "Databases & Tools (MySQL, Git, GitHub)",
      progressPercentage: "20%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: false, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Software Engineer",
      company: "Facebook",
      companylogo: require("./assets/images/facebookLogo.png"),
      date: "June 2018 – Present",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      descBullets: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
      ]
    },
    {
      role: "Front-End Developer",
      company: "Quora",
      companylogo: require("./assets/images/quoraLogo.png"),
      date: "May 2017 – May 2018",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    {
      role: "Software Engineer Intern",
      company: "Airbnb",
      companylogo: require("./assets/images/airbnbLogo.png"),
      date: "Jan 2015 – Sep 2015",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {

  title: "Projects",
  subtitle: "Academic and Personal Projects",
  projects: [
    {
      
      projectName: "DOOR-LOCK-STATUS-MONITORING AND ALERT SYSTEM",
      projectDesc: "An IOT based security solution that monitors door lock status and triggers a buzzer on detecting tampering or unauthorized access",
      footerLink: [
        {
          name: "CLICK ME",
          url: "https://github.com/NishatTamannaKabir/DOOR-LOCK-STATUS-AND-MONITORING-SYSTEM.git"
        }
        //  you can add extra buttons here.
      ]
    },
  {
      
      projectName: "DREAM DAYS",
      projectDesc: "A responsive adventure website designed for organizing camping and trekking across India",
      footerLink: [
        {
          name: "CLICK ME",
          url: "https://nishattamannakabir.github.io/Dream-Days/"
        }
        //  you can add extra buttons here.
      ]
    },
    
    {
      
      projectName: "VIRTUAL HERBAL GARDEN (SIH)",
      projectDesc: "Website showcasing medicinal plants used in AYUSH (SIH Problem Statement ID – SIH-1555)",
      footerLink: [
        {
          name: "CLICK ME",
          url: "https://drive.google.com/file/d/1aauWA-X0_ESLiM7h3fjgwsvfFTYuk6b6/view?usp=drivesdk"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Certifications and Training 🏅"),
  subtitle:
    "Professional training and academic certifications and some cool stuffs that I have done !",

  achievementsCards: [
    {
      title: "Python Django Training",
      subtitle:
        "Ardent Computech Pvt.Ltd. (March 2024)",
       image: require("./assets/images/pwithdjango.jpeg"),
       
      
      footerLink: [
       
      ]
    
    },
    {
      title: "Internet of Things(IOT) Training",
      subtitle:
        "Ardent Computech Pvt.Ltd. (August 2024)",
      image: require("./assets/images/IOT.jpeg"),
      imageAlt: "IOT Training",
      footerLink: [
        
      ]
    },
   
     {
      title: "MongoDB Training",
      subtitle:
        "Euphoria (March 2025)",
       image: require("./assets/images/euphoria.jpeg"),
       
      
      footerLink: [
       
      ]
    
    },
     {
      title: "Introduction To HTML5",
      subtitle:
        "Coursera-University of Michigan (Nov 2023)",
       image: require("./assets/images/HTML5.jpeg"),
       
      
      footerLink: [
       
      ]
    
    },
  {
      title: "CSS Training Certification",
      subtitle:
        "EduPyramids (Spoken Tutorial – IIT Bombay), Score: 85% (Nov 2025)",
       image: require("./assets/images/css.jpeg"),
       
      
      footerLink: [
       
      ]
    
    },
      {
      title: "Inter-Departmental Quiz Competition – QuizWiz 2K25",
      subtitle:
        "EduPyramids (Quiz & Debate Club, Dr. Sudhir Chandra Sur Institute of Technology | 2025",
       image: require("./assets/images/qk.jpeg"),
       
      
      footerLink: [
       
      ]
    
    },
    
      {
      title: "Through The Lens – Tech Fest Manthan 2K25",
      subtitle:
        "EduPyramids (Annual Tech Fest Manthan, Dr. Sudhir Chandra Sur Institute of Technology (Mar 2025)",
       image: require("./assets/images/lens.jpeg"),
       
      
      footerLink: [
       
      ]
    
    },
    
     {
      title: "Quiz Competition – Tech Fest Manthan 2K25",
      subtitle:
        "Annual Tech Fest Manthan, Dr. Sudhir Chandra Sur Institute of Technology | Mar 2025",
       image: require("./assets/images/quiz.jpeg"),
       
      
      footerLink: [
       
      ]
    
    },
    
     {
      title: "Poster Making & Painting Competition",
      subtitle:
        "Literary Committee, Dr. Sudhir Chandra Sur Institute of Technology (Nov 2022)",
       image: require("./assets/images/poster.jpeg"),
       
      
      footerLink: [
       
      ]
    
    },
    {
      title: "Data Science Demystified Workshop",
      subtitle: "Microsoft Learn Student Ambassadors (2023)",
      image: require("./assets/images/datasc.jpeg"),
      imageAlt: "Data Science",
      footerLink: [
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
 
  number: "+91-9907842661",
  email_address: "nishtamannakabir@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
