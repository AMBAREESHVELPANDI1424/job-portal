// const mongoose = require("mongoose");
// require("dotenv").config();

// const User = require("./models/User");
// const Job = require("./models/Job");
// const Application = require("./models/Application");
// const Notification = require("./models/Notification");

// const seedData = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("Connected to MongoDB");

//     // Clear existing mock data
//     await User.deleteMany({ email: { $ne: "admin@jobportal.com" } });
//     await Job.deleteMany({});
//     await Application.deleteMany({});
//     await Notification.deleteMany({});
//     console.log("Cleared old mock data");

//     // 1. Admin
//     let admin = await User.findOne({ email: "admin@jobportal.com" });
//     if (!admin) {
//       admin = await User.create({
//         name: "Admin",
//         email: "admin@jobportal.com",
//         password: "admin123",
//         role: "admin",
//         status: "approved",
//       });
//       console.log("Admin user created successfully");
//     }

//     // 2. Recruiters
//     const recruiter1 = await User.create({
//       name: "Tech Corp HR",
//       email: "hr@techcorp.com",
//       password: "password123",
//       role: "recruiter",
//       status: "approved",
//       companyName: "Tech Corp",
//       companyDescription: "Leading tech solutions provider.",
//       companyWebsite: "https://techcorp.com",
//     });

//     const recruiter2 = await User.create({
//       name: "Design Studio Recruiter",
//       email: "talent@designstudio.com",
//       password: "password123",
//       role: "recruiter",
//       status: "approved",
//       companyName: "Design Studio",
//       companyDescription: "Creative design agency.",
//       companyWebsite: "https://designstudio.com",
//     });
//     console.log("Recruiters created successfully");

//     // 3. Job Seekers
//     const user1 = await User.create({
//       name: "Alice Software",
//       email: "alice@example.com",
//       password: "password123",
//       role: "user",
//       status: "approved",
//       skills: "React, Node.js, Express",
//       location: "New York",
//       experience: "3 years of full-stack development",
//       bio: "Passionate software engineer.",
//     });

//     const user2 = await User.create({
//       name: "Bob Designer",
//       email: "bob@example.com",
//       password: "password123",
//       role: "user",
//       status: "approved",
//       skills: "Figma, UI/UX, Adobe CC",
//       location: "San Francisco",
//       experience: "5 years of design experience",
//       bio: "Creative UI/UX designer.",
//     });

//     const user3 = await User.create({
//       name: "Charlie Dev",
//       email: "charlie@example.com",
//       password: "password123",
//       role: "user",
//       status: "approved",
//       skills: "Python, Django, PostgreSQL",
//       location: "Remote",
//       experience: "2 years backend development",
//       bio: "Backend developer looking for new opportunities.",
//     });
//     console.log("Job Seekers created successfully");

//     // 4. Jobs
//     const job1 = await Job.create({
//       title: "Frontend Developer",
//       description: "We are looking for a skilled React developer to join our team and build amazing user interfaces.",
//       salary: "$90,000 - $120,000",
//       location: "New York / Hybrid",
//       company: "Tech Corp",
//       type: "Full-time",
//       experienceLevel: "Mid",
//       skills: ["React", "JavaScript", "CSS"],
//       createdBy: recruiter1._id,
//       isActive: true,
//     });

//     const job2 = await Job.create({
//       title: "Backend Engineer",
//       description: "Join us to scale our Node.js and Express backend infrastructure.",
//       salary: "$100,000 - $130,000",
//       location: "Remote",
//       company: "Tech Corp",
//       type: "Full-time",
//       experienceLevel: "Senior",
//       skills: ["Node.js", "Express", "MongoDB"],
//       createdBy: recruiter1._id,
//       isActive: true,
//     });

//     const job3 = await Job.create({
//       title: "UI/UX Designer",
//       description: "Design intuitive and beautiful user experiences for our web and mobile applications.",
//       salary: "$80,000 - $110,000",
//       location: "San Francisco / On-site",
//       company: "Design Studio",
//       type: "Full-time",
//       experienceLevel: "Mid",
//       skills: ["Figma", "UI/UX", "Prototyping"],
//       createdBy: recruiter2._id,
//       isActive: true,
//     });

//     const job4 = await Job.create({
//       title: "Graphic Designer Intern",
//       description: "Great opportunity for a recent graduate to learn and grow in a creative environment.",
//       salary: "$20 / hour",
//       location: "Remote",
//       company: "Design Studio",
//       type: "Internship",
//       experienceLevel: "Entry",
//       skills: ["Adobe Illustrator", "Photoshop", "Creativity"],
//       createdBy: recruiter2._id,
//       isActive: true,
//     });

//     const job5 = await Job.create({
//       title: "Python Developer",
//       description: "Looking for an experienced Python developer to work on data pipelines.",
//       salary: "$110,000 - $140,000",
//       location: "Remote",
//       company: "Tech Corp",
//       type: "Contract",
//       experienceLevel: "Senior",
//       skills: ["Python", "Django", "SQL"],
//       createdBy: recruiter1._id,
//       isActive: true,
//     });
//     console.log("Jobs created successfully");

//     // 5. Applications
//     await Application.create({
//       userId: user1._id,
//       jobId: job1._id,
//       status: "reviewed",
//       coverLetter: "I would love to work as a frontend developer at Tech Corp. I have 3 years of React experience.",
//     });

//     await Application.create({
//       userId: user2._id,
//       jobId: job3._id,
//       status: "pending",
//       coverLetter: "I am a perfect fit for this UI/UX Designer role.",
//     });

//     await Application.create({
//       userId: user3._id,
//       jobId: job5._id,
//       status: "accepted",
//       coverLetter: "My python skills are excellent and I am ready to start immediately.",
//     });
//     console.log("Applications created successfully");

//     // 6. Notifications
//     await Notification.create({
//       userId: user1._id,
//       message: "Your application for Frontend Developer has been reviewed.",
//       type: "general",
//       relatedJob: job1._id,
//     });

//     await Notification.create({
//       userId: user3._id,
//       message: "Congratulations! You have been selected for the Python Developer position.",
//       type: "selected",
//       relatedJob: job5._id,
//     });
//     console.log("Notifications created successfully");

//     console.log("\n--- Mock Data Credentials ---");
//     console.log("Admin: admin@jobportal.com / admin123");
//     console.log("Recruiter: hr@techcorp.com / password123");
//     console.log("Job Seeker: alice@example.com / password123");
//     console.log("-----------------------------");

//     process.exit(0);
//   } catch (error) {
//     console.error("Seed error:", error);
//     process.exit(1);
//   }
// };

// seedData();


const mongoose = require("mongoose");
require("dotenv").config();
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Job = require("./models/Job");
const Application = require("./models/Application");
const Notification = require("./models/Notification");

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Clear ALL data (important for fresh seed)
    await User.deleteMany({});
    await Job.deleteMany({});
    await Application.deleteMany({});
    await Notification.deleteMany({});
    console.log("Cleared old data");

    // 🔐 Hash passwords
    const adminPassword = await bcrypt.hash("admin123", 10);
    const recruiterPassword = await bcrypt.hash("password123", 10);
    const userPassword = await bcrypt.hash("password123", 10);

    // 1. Admin
    const admin = await User.create({
      name: "Admin",
      email: "admin@jobportal.com",
      password: adminPassword,
      role: "admin",
      status: "approved",
    });

    // 2. Recruiters
    const recruiter1 = await User.create({
      name: "Tech Corp HR",
      email: "hr@techcorp.com",
      password: recruiterPassword,
      role: "recruiter",
      status: "approved",
      companyName: "Tech Corp",
      companyDescription: "Leading tech solutions provider.",
      companyWebsite: "https://techcorp.com",
    });

    const recruiter2 = await User.create({
      name: "Design Studio Recruiter",
      email: "talent@designstudio.com",
      password: recruiterPassword,
      role: "recruiter",
      status: "approved",
      companyName: "Design Studio",
      companyDescription: "Creative design agency.",
      companyWebsite: "https://designstudio.com",
    });

    console.log("Recruiters created");

    // 3. Job Seekers
    const user1 = await User.create({
      name: "Alice Software",
      email: "alice@example.com",
      password: userPassword,
      role: "user",
      status: "approved",
      skills: "React, Node.js, Express",
      location: "New York",
      experience: "3 years",
      bio: "Software engineer",
    });

    const user2 = await User.create({
      name: "Bob Designer",
      email: "bob@example.com",
      password: userPassword,
      role: "user",
      status: "approved",
    });

    const user3 = await User.create({
      name: "Charlie Dev",
      email: "charlie@example.com",
      password: userPassword,
      role: "user",
      status: "approved",
    });

    console.log("Users created");

    // 4. Jobs
    const job1 = await Job.create({
      title: "Frontend Developer",
      description: "React developer needed",
      salary: "$100k",
      location: "Remote",
      company: "Tech Corp",
      type: "Full-time",
      experienceLevel: "Mid",
      skills: ["React"],
      createdBy: recruiter1._id,
      isActive: true,
    });

    const job2 = await Job.create({
      title: "Backend Developer",
      description: "Node.js developer needed",
      salary: "$120k",
      location: "Remote",
      company: "Tech Corp",
      type: "Full-time",
      experienceLevel: "Senior",
      skills: ["Node.js"],
      createdBy: recruiter1._id,
      isActive: true,
    });

    console.log("Jobs created");

    // 5. Applications
    await Application.create({
      userId: user1._id,
      jobId: job1._id,
      status: "pending",
      coverLetter: "I am interested",
    });

    console.log("Applications created");

    // 6. Notifications
    await Notification.create({
      userId: user1._id,
      message: "Application submitted",
      type: "general",
      relatedJob: job1._id,
    });

    console.log("Notifications created");

    console.log("\n--- LOGIN DETAILS ---");
    console.log("Admin: admin@jobportal.com / admin123");
    console.log("Recruiter: hr@techcorp.com / password123");
    console.log("---------------------");

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
console.log("URI:", process.env.MONGO_URI);
seedData();
