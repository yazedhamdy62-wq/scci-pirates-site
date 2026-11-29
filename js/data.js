/* Placeholder content. Replace names, dates and text with the real ones. */
const DATA = {
 about: "We are the Students' Conference on Communication and Information (SCCI): a crew of students who learn, build and share. Every year we sail through workshops, talks and challenges together.",
 workshops: [
  {id:"kraken", monster:"kraken", name:"Devology: Web and Cloud", level:"Beginner", date:"Sat 14 Feb 2027", time:"10:00 - 14:00", seats:40, place:"Hall A", by:"Captain Rania",
   short:"Build your first website from scratch with HTML, CSS and a pinch of JavaScript.",
   long:"A hands-on session where every sailor leaves with a live page. We start from an empty file and end with a responsive site.",
   learn:["How a web page is built","HTML structure and CSS styling","Making pages respond to phones","Publishing your work online"], bring:"Laptop and a code editor"},
  {id:"leviathan", monster:"leviathan", name:"Marketeers: Brand Strategy", level:"Intermediate", date:"Sun 15 Feb 2027", time:"10:00 - 15:00", seats:35, place:"Lab 2", by:"Navigator Omar",
   short:"Learn storytelling, audience research and campaign planning through real projects.",
   long:"We clean a real dataset, find patterns and train a small model. No heavy math, just curiosity.",
   learn:["Reading and cleaning data","Charts that tell a story","Training a first model","Reading the results honestly"], bring:"Laptop with Python installed"},
  {id:"shark", monster:"shark", name:"Tech Crew: Embedded and IoT", level:"Intermediate", date:"Sat 21 Feb 2027", time:"11:00 - 15:00", seats:30, place:"Lab 1", by:"Gunner Salma",
   short:"Design smart circuits, sensor networks and connected prototypes step by step.",
   long:"A safe, legal playground. We break a practice target, then fix it and talk about habits that keep you safe.",
   learn:["Common web attacks","Passwords and 2FA done right","Capture the flag basics","Staying safe online"], bring:"Laptop"},
  {id:"whale", monster:"whale", name:"Workshop 4: Name to be announced", level:"Beginner", date:"Sun 22 Feb 2027", time:"10:00 - 13:00", seats:45, place:"Hall B", by:"Cartographer Mariam",
   short:"Design screens people enjoy using, from sketch to prototype.",
   long:"We learn layout, colour and spacing, test ideas on real people and build a clickable prototype.",
   learn:["Layout, colour and type","User flows and wireframes","Prototyping in Figma","Quick usability tests"], bring:"Laptop, free Figma account"},
  {id:"anbar", monster:"anbar", name:"Anbar: Networks and Cloud", level:"Advanced", date:"Sat 28 Feb 2027", time:"10:00 - 16:00", seats:25, place:"Lab 3", by:"Quartermaster Karim",
   short:"Follow a message across the sea of the internet and host your own app.",
   long:"From IP addresses to servers: we trace packets, set up a small server and deploy an app to the cloud.",
   learn:["How data travels","DNS, IP and ports","Deploying an app","Keeping services running"], bring:"Laptop"}
 ],
 crew: [
  {id:"rania", name:"Rania Hassan", role:"Captain", team:"Head", bio:"Leads the crew and keeps the ship on course. Loves clear plans and strong coffee.", skills:["Leadership","Planning","Public speaking"]},
  {id:"omar", name:"Omar Adel", role:"First Mate", team:"Head", bio:"Right hand of the captain. Makes sure every task has a name next to it.", skills:["Coordination","Reports","Problem solving"]},
  {id:"salma", name:"Salma Nabil", role:"Gunner", team:"IT", bio:"Builds and breaks things in the IT team. Calm when the build fails.", skills:["Web","Security","Git"]},
  {id:"karim", name:"Karim Samy", role:"Quartermaster", team:"HR", bio:"Looks after the crew: onboarding, mood and fair shifts.", skills:["Communication","Events","Mentoring"]},
  {id:"mariam", name:"Mariam Tarek", role:"Cartographer", team:"Design", bio:"Draws the maps: posters, screens and anything that needs to look good.", skills:["UI/UX","Illustration","Branding"]},
  {id:"youssef", name:"Youssef Ali", role:"Navigator", team:"Academic", bio:"Plans the workshops and finds the best speakers for each route.", skills:["Teaching","Research","Scheduling"]},
  {id:"nour", name:"Nour Khaled", role:"Lookout", team:"Media", bio:"Always watching the horizon with a camera in hand.", skills:["Photography","Video","Social media"]},
  {id:"hana", name:"Hana Ibrahim", role:"Bosun", team:"Logistics", bio:"Keeps the deck tidy and the event day running on time.", skills:["Logistics","Teamwork","Budget"]}
 ],
 gallery: [
  {t:"Opening day",c:"sea",k:"Events"},{t:"The treasure map",c:"map",k:"Design"},{t:"Night workshop",c:"night",k:"Workshops"},
  {t:"Prize chest",c:"treasure",k:"Events"},{t:"Stormy hackathon",c:"storm",k:"Workshops"},{t:"Crew island trip",c:"island",k:"Crew"},
  {t:"Setting sail",c:"sea",k:"Crew"},{t:"Route planning",c:"map",k:"Workshops"},{t:"Moonlit talk",c:"night",k:"Events"},
  {t:"Final ceremony",c:"treasure",k:"Events"},{t:"Rough waters",c:"storm",k:"Crew"},{t:"Land ahoy",c:"island",k:"Design"}
 ],
 pages: [
  ["index.html","Landing","landing"],["home.html","Home","home"],["about.html","About us","about"],["workshops.html","Workshops","workshops"],
  ["workshop.html","Workshop details","workshop"],["crew.html","Crew","crew"],["crew-profile.html","Crew profile","crew-profile"],
  ["gallery.html","Gallery","gallery"],["contact.html","Contact","contact"]
 ]
};
