const User = require("./modules/userModel");
const Event = require("./modules/eventModel");
const DanceClass = require("./modules/danceClassModel");
const Instructor = require("./modules/instructorModel");
const Gallery = require("./modules/galleryModel");
const Homepage = require("./modules/homepageModel");
const About = require("./modules/aboutModel");
const Contact = require("./modules/contactModel");
const Schedule = require("./modules/scheduleModel");

async function seedDatabase() {
  try {
    console.log("🌱 Checking database seed status...");

    // 1. Seed Admin & Standard User
    const adminExists = await User.findOne({ role: "Admin" });
    if (!adminExists) {
      const admin = new User({
        name: "DJD Club Admin",
        email: "admin@djdclub.com",
        phone: "+91 98765 00000",
        role: "Admin",
      });
      admin.setPassword("admin123");
      await admin.save();
      console.log("✅ Default Admin created: admin@djdclub.com / admin123");
    }

    const userExists = await User.findOne({ email: "user@djdclub.com" });
    if (!userExists) {
      const user = new User({
        name: "Standard Student",
        email: "user@djdclub.com",
        phone: "+91 98765 11111",
        role: "User",
      });
      user.setPassword("user123");
      await user.save();
      console.log("✅ Default User created: user@djdclub.com / user123");
    }

    // 2. Seed Homepage
    const hpCount = await Homepage.countDocuments();
    if (hpCount === 0) {
      await Homepage.create({
        heroBadge: "🔥 Join the Elite Dance Community",
        heroTitle: "Dance With Passion & Flair",
        heroSubtitle: "Welcome to DJD Club. Master Hip-Hop, Classical, Contemporary, and Freestyle from certified, award-winning instructors.",
        heroButtonText: "Join Now",
        heroButtonLink: "/sign",
        heroSecondaryButtonText: "Explore Club",
        heroSecondaryButtonLink: "/about",
        heroBgImage: "/dance.png",
      });
      console.log("✅ Homepage content seeded.");
    }

    // 3. Seed About
    const aboutCount = await About.countDocuments();
    if (aboutCount === 0) {
      await About.create({
        aboutTitle: "About DJD Club",
        subtitle: "Inspiring dancers, building confidence, and creating unforgettable performances.",
        description: "DJD Club is a passionate dance academy dedicated to nurturing artistic movement for dancers of all age groups and experience levels. We offer structured training in Hip-Hop, Classical, Contemporary, Freestyle, and Fusion dance styles.",
        vision: "To be recognized as a premier international dance institution empowering performers to express themselves on global stages.",
        mission: "To inspire every student through dance by offering world-class training, instilling creative discipline, and fostering a supportive community.",
        history: "Established in 2016, DJD Club has trained over 500+ dancers and achieved national championship trophies.",
        statistics: [
          { number: "500+", label: "Active Students", color: "text-primary" },
          { number: "20+", label: "Professional Trainers", color: "text-success" },
          { number: "50+", label: "Competitions Won", color: "text-danger" },
          { number: "10+", label: "Years Experience", color: "text-warning" },
        ],
        image: "/dj.webp",
      });
      console.log("✅ About content seeded.");
    }

    // 4. Seed Contact
    const contactCount = await Contact.countDocuments();
    if (contactCount === 0) {
      await Contact.create({
        phone: "+91 98765 43210",
        email: "contact@djdclub.com",
        address: "123 Dance Avenue, Performing Arts District, Metro City, 110001",
        googleMapsUrl: "https://maps.google.com",
        socialLinks: {
          instagram: "https://instagram.com",
          facebook: "https://facebook.com",
          twitter: "https://twitter.com",
          youtube: "https://youtube.com",
        },
      });
      console.log("✅ Contact info seeded.");
    }

    // 5. Seed Schedule
    const schedCount = await Schedule.countDocuments();
    if (schedCount === 0) {
      await Schedule.insertMany([
        { day: "Monday", style: "Hip-Hop", time: "5:00 PM - 7:00 PM", instructor: "Rahul Kumar" },
        { day: "Wednesday", style: "Contemporary", time: "6:00 PM - 8:00 PM", instructor: "Vikram Singh" },
        { day: "Friday", style: "Classical", time: "4:00 PM - 6:00 PM", instructor: "Anjali Sharma" },
        { day: "Sunday", style: "Freestyle", time: "10:00 AM - 12:00 PM", instructor: "Special Guest" },
      ]);
      console.log("✅ Schedule slots seeded.");
    }

    // 6. Seed Classes
    const classCount = await DanceClass.countDocuments();
    if (classCount === 0) {
      await DanceClass.insertMany([
        {
          title: "Urban Hip-Hop Masterclass",
          category: "Hip-Hop",
          instructor: "Rahul Kumar",
          style: "Street & Beats",
          duration: "90 mins",
          ageGroup: "12+ Years",
          schedule: "Mon & Wed 5:00 PM",
          fee: 1500,
          description: "Learn advanced popping, locking, isolations, and choreography routines.",
          image: "/sty1.png",
        },
        {
          title: "Expressive Contemporary",
          category: "Contemporary",
          instructor: "Vikram Singh",
          style: "Grace & Flow",
          duration: "60 mins",
          ageGroup: "All Ages",
          schedule: "Tue & Thu 6:00 PM",
          fee: 1800,
          description: "Focus on floorwork, emotional expression, balance, and fluid body movement.",
          image: "/sty2.webp",
        },
        {
          title: "Classical Kathak & Fusion",
          category: "Classical",
          instructor: "Anjali Sharma",
          style: "Traditional & Stage",
          duration: "75 mins",
          ageGroup: "8+ Years",
          schedule: "Fri & Sat 4:00 PM",
          fee: 2000,
          description: "Rhythmic footwork, expressions (Abhinaya), and classical spins.",
          image: "/sty3.webp",
        },
      ]);
      console.log("✅ Dance classes seeded.");
    }

    // 7. Seed Events
    const eventCount = await Event.countDocuments();
    if (eventCount === 0) {
      await Event.insertMany([
        {
          title: "Annual DJD Street Battle 2026",
          description: "Showcase your energy in 1v1 and crew dance battles. Cash prizes & trophies awarded!",
          date: "August 15, 2026",
          time: "4:00 PM Onwards",
          venue: "DJD Arena Main Stage",
          image: "/sty1.png",
          category: "Competition",
          registrationLink: "/sign",
          status: "Upcoming",
        },
        {
          title: "Summer Contemporary Showcase",
          description: "A theatrical dance performance night by our top student choreographers.",
          date: "September 05, 2026",
          time: "6:30 PM",
          venue: "City Performing Arts Auditorium",
          image: "/sty2.webp",
          category: "Showcase",
          registrationLink: "/sign",
          status: "Upcoming",
        },
      ]);
      console.log("✅ Events seeded.");
    }

    // 8. Seed Instructors
    const instCount = await Instructor.countDocuments();
    if (instCount === 0) {
      await Instructor.insertMany([
        {
          name: "Rahul Kumar",
          photo: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400&h=400",
          experience: "8+ Years",
          designation: "Head Hip-Hop Choreographer",
          specialization: "Urban Street Dance & Locking",
          biography: "Winner of National Street Dance Championship 2023. Has trained 200+ dancers.",
          socialLinks: { instagram: "https://instagram.com", facebook: "", linkedin: "", youtube: "" },
        },
        {
          name: "Anjali Sharma",
          photo: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&q=80&w=400&h=400",
          experience: "10+ Years",
          designation: "Classical Fusion Master",
          specialization: "Kathak, Bharatnatyam & Contemporary Fusion",
          biography: "Sangeet Natak Akademi performer and international stage festival lead artist.",
          socialLinks: { instagram: "https://instagram.com", facebook: "", linkedin: "", youtube: "" },
        },
        {
          name: "Vikram Singh",
          photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=400",
          experience: "6+ Years",
          designation: "Contemporary Artist",
          specialization: "Lyrical Contemporary & Partnering",
          biography: "Choreographed for major television events and music video productions.",
          socialLinks: { instagram: "https://instagram.com", facebook: "", linkedin: "", youtube: "" },
        },
      ]);
      console.log("✅ Instructors seeded.");
    }

    // 9. Seed Gallery
    const galCount = await Gallery.countDocuments();
    if (galCount === 0) {
      await Gallery.insertMany([
        { title: "Hip Hop Vibes", mediaType: "image", url: "/sty1.png", album: "Street Dance", tag: "Street & Beats" },
        { title: "Contemporary Expression", mediaType: "image", url: "/sty2.webp", album: "Showcase 2025", tag: "Grace & Flow" },
        { title: "Stage Performance", mediaType: "image", url: "/sty3.webp", album: "Live Shows", tag: "Live Energy" },
      ]);
      console.log("✅ Gallery items seeded.");
    }
  } catch (error) {
    console.error("⚠️ Seeding error:", error.message);
  }
}

module.exports = seedDatabase;
