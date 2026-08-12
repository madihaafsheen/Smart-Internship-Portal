const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const { connectDB, getMockData, saveMockData } = require('../config/db');

// Models for MongoDB mode
const Student = require('../models/Student');
const Company = require('../models/Company');
const Internship = require('../models/Internship');
const Application = require('../models/Application');
const Admin = require('../models/Admin');

const seedData = async () => {
  console.log('🌱 Starting database seeding process...');

  const passwordStudent1 = await bcrypt.hash('alice123', 10);
  const passwordStudent2 = await bcrypt.hash('bob123', 10);
  const passwordCompany1 = await bcrypt.hash('tech123', 10);
  const passwordCompany2 = await bcrypt.hash('design123', 10);
  const passwordAdmin = await bcrypt.hash('admin123', 10);

  if (global.useMockDB) {
    console.log('🌱 Seeding local JSON database...');
    
    const db = {
      users: [
        {
          _id: 'mock_std_1',
          name: 'Alice Smith',
          email: 'alice@gmail.com',
          password: passwordStudent1,
          phone: '9876543210',
          college: 'IIT Bombay',
          degree: 'B.Tech Computer Science',
          skills: ['React', 'Node.js', 'CSS', 'JavaScript'],
          resume: '',
          profileImage: '',
          role: 'Student',
          createdAt: new Date().toISOString()
        },
        {
          _id: 'mock_std_2',
          name: 'Bob Jones',
          email: 'bob@gmail.com',
          password: passwordStudent2,
          phone: '8765432109',
          college: 'BITS Pilani',
          degree: 'B.E. Information Technology',
          skills: ['Python', 'SQL', 'Django', 'HTML'],
          resume: '',
          profileImage: '',
          role: 'Student',
          createdAt: new Date().toISOString()
        },
        {
          _id: 'mock_com_1',
          companyName: 'TechCorp Solutions',
          email: 'techcorp@gmail.com',
          password: passwordCompany1,
          website: 'https://techcorp.com',
          location: 'Bengaluru, India',
          description: 'TechCorp Solutions is a leading global software provider specializing in cloud systems, web architectures, and mobile app design.',
          logo: '',
          role: 'Company',
          createdAt: new Date().toISOString()
        },
        {
          _id: 'mock_com_2',
          companyName: 'DesignStudio Agency',
          email: 'designstudio@gmail.com',
          password: passwordCompany2,
          website: 'https://designstudio.io',
          location: 'Mumbai, India',
          description: 'DesignStudio is an award-winning creative agency focused on user experience, UI frameworks, branding, and modern front-ends.',
          logo: '',
          role: 'Company',
          createdAt: new Date().toISOString()
        }
      ],
      internships: [
        {
          _id: 'mock_intern_1',
          title: 'Full-Stack Developer Intern',
          company: 'mock_com_1',
          description: 'We are seeking a Full-Stack developer comfortable with MERN stack. You will build user features, integrate third-party web APIs, and write modular backend endpoints.',
          stipend: 15000,
          duration: '3 Months',
          location: 'Bengaluru',
          mode: 'Remote',
          skillsRequired: ['React', 'Node.js', 'MongoDB', 'Express'],
          lastDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
          createdAt: new Date().toISOString()
        },
        {
          _id: 'mock_intern_2',
          title: 'Python & Django Engineer',
          company: 'mock_com_1',
          description: 'Join our backend systems team to write algorithms, design database models, and build robust dashboard utilities using Django.',
          stipend: 18000,
          duration: '6 Months',
          location: 'Bengaluru / Hybrid',
          mode: 'Hybrid',
          skillsRequired: ['Python', 'Django', 'PostgreSQL', 'REST API'],
          lastDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date().toISOString()
        },
        {
          _id: 'mock_intern_3',
          title: 'UI/UX Designer Intern',
          company: 'mock_com_2',
          description: 'Looking for a creative designer to draft Figma prototypes, conduct customer research, and build beautiful landing pages.',
          stipend: 12000,
          duration: '4 Months',
          location: 'Mumbai',
          mode: 'Onsite',
          skillsRequired: ['Figma', 'UI Design', 'CSS', 'HTML'],
          lastDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date().toISOString()
        },
        {
          _id: 'mock_intern_4',
          title: 'Frontend React Developer',
          company: 'mock_com_2',
          description: 'Seeking a frontend developer who loves Tailwind and React. You will work on layouts, dark mode components, and web hooks.',
          stipend: 10000,
          duration: '3 Months',
          location: 'Remote',
          mode: 'Remote',
          skillsRequired: ['React', 'JavaScript', 'CSS', 'Tailwind'],
          lastDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date().toISOString()
        }
      ],
      applications: [
        {
          _id: 'mock_app_1',
          studentId: 'mock_std_1',
          internshipId: 'mock_intern_1',
          status: 'Pending',
          appliedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          _id: 'mock_app_2',
          studentId: 'mock_std_2',
          internshipId: 'mock_intern_2',
          status: 'Accepted',
          appliedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
        }
      ],
      admins: [
        {
          _id: 'mock_adm_1',
          username: 'admin',
          password: passwordAdmin,
          role: 'Admin'
        }
      ]
    };

    saveMockData(db);
    console.log('✅ Mock data seeded successfully in backend/data/db.json!');
    process.exit(0);
  } else {
    // MongoDB mode seeding
    try {
      // Clear current collections
      await Student.deleteMany({});
      await Company.deleteMany({});
      await Internship.deleteMany({});
      await Application.deleteMany({});
      await Admin.deleteMany({});

      console.log('🧹 Existing collections cleared.');

      // Create Admin
      const adminUser = new Admin({
        username: 'admin',
        password: passwordAdmin
      });
      await adminUser.save();
      console.log('🔑 Admin account seeded (username: admin, password: admin123)');

      // Create Students
      const std1 = new Student({
        name: 'Alice Smith',
        email: 'alice@gmail.com',
        password: passwordStudent1,
        phone: '9876543210',
        college: 'IIT Bombay',
        degree: 'B.Tech Computer Science',
        skills: ['React', 'Node.js', 'CSS', 'JavaScript']
      });
      await std1.save();

      const std2 = new Student({
        name: 'Bob Jones',
        email: 'bob@gmail.com',
        password: passwordStudent2,
        phone: '8765432109',
        college: 'BITS Pilani',
        degree: 'B.E. Information Technology',
        skills: ['Python', 'SQL', 'Django', 'HTML']
      });
      await std2.save();
      console.log('👨‍🎓 Students seeded (alice@gmail.com, bob@gmail.com)');

      // Create Companies
      const com1 = new Company({
        companyName: 'TechCorp Solutions',
        email: 'techcorp@gmail.com',
        password: passwordCompany1,
        website: 'https://techcorp.com',
        location: 'Bengaluru, India',
        description: 'TechCorp Solutions is a leading global software provider specializing in cloud systems, web architectures, and mobile app design.'
      });
      await com1.save();

      const com2 = new Company({
        companyName: 'DesignStudio Agency',
        email: 'designstudio@gmail.com',
        password: passwordCompany2,
        website: 'https://designstudio.io',
        location: 'Mumbai, India',
        description: 'DesignStudio is an award-winning creative agency focused on user experience, UI frameworks, branding, and modern front-ends.'
      });
      await com2.save();
      console.log('🏢 Companies seeded (techcorp@gmail.com, designstudio@gmail.com)');

      // Create Internships
      const intern1 = new Internship({
        title: 'Full-Stack Developer Intern',
        company: com1._id,
        description: 'We are seeking a Full-Stack developer comfortable with MERN stack. You will build user features, integrate third-party web APIs, and write modular backend endpoints.',
        stipend: 15000,
        duration: '3 Months',
        location: 'Bengaluru',
        mode: 'Remote',
        skillsRequired: ['React', 'Node.js', 'MongoDB', 'Express'],
        lastDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      });
      await intern1.save();

      const intern2 = new Internship({
        title: 'Python & Django Engineer',
        company: com1._id,
        description: 'Join our backend systems team to write algorithms, design database models, and build robust dashboard utilities using Django.',
        stipend: 18000,
        duration: '6 Months',
        location: 'Bengaluru / Hybrid',
        mode: 'Hybrid',
        skillsRequired: ['Python', 'Django', 'PostgreSQL', 'REST API'],
        lastDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)
      });
      await intern2.save();

      const intern3 = new Internship({
        title: 'UI/UX Designer Intern',
        company: com2._id,
        description: 'Looking for a creative designer to draft Figma prototypes, conduct customer research, and build beautiful landing pages.',
        stipend: 12000,
        duration: '4 Months',
        location: 'Mumbai',
        mode: 'Onsite',
        skillsRequired: ['Figma', 'UI Design', 'CSS', 'HTML'],
        lastDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000)
      });
      await intern3.save();

      const intern4 = new Internship({
        title: 'Frontend React Developer',
        company: com2._id,
        description: 'Seeking a frontend developer who loves Tailwind and React. You will work on layouts, dark mode components, and web hooks.',
        stipend: 10000,
        duration: '3 Months',
        location: 'Remote',
        mode: 'Remote',
        skillsRequired: ['React', 'JavaScript', 'CSS', 'Tailwind'],
        lastDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000)
      });
      await intern4.save();
      console.log('💼 Internships seeded.');

      // Create Applications
      const app1 = new Application({
        studentId: std1._id,
        internshipId: intern1._id,
        status: 'Pending'
      });
      await app1.save();

      const app2 = new Application({
        studentId: std2._id,
        internshipId: intern2._id,
        status: 'Accepted'
      });
      await app2.save();
      console.log('📄 Applications seeded.');

      console.log('✅ MongoDB data seeded successfully!');
      process.exit(0);
    } catch (err) {
      console.error('❌ Error seeding MongoDB:', err);
      process.exit(1);
    }
  }
};

// Start connection then run seed
connectDB().then(() => {
  seedData();
});
