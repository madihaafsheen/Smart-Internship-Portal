const Student = require('../models/Student');
const Company = require('../models/Company');
const Internship = require('../models/Internship');
const Application = require('../models/Application');
const { getMockData, saveMockData } = require('../config/db');

// Update user profile (Student or Company)
exports.updateProfile = async (req, res) => {
  const userId = req.user.id;
  const role = req.user.role;
  const { name, companyName, phone, college, degree, skills, website, location, description } = req.body;

  try {
    // Process files if uploaded
    let profileImageUrl = '';
    let resumeUrl = '';
    let logoUrl = '';

    if (req.files) {
      if (req.files.profileImage && req.files.profileImage[0]) {
        profileImageUrl = `/uploads/${req.files.profileImage[0].filename}`;
      }
      if (req.files.resume && req.files.resume[0]) {
        resumeUrl = `/uploads/${req.files.resume[0].filename}`;
      }
      if (req.files.logo && req.files.logo[0]) {
        logoUrl = `/uploads/${req.files.logo[0].filename}`;
      }
    }

    if (global.useMockDB) {
      const db = getMockData();
      const userIndex = db.users.findIndex(u => u._id === userId);

      if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
      }

      const user = db.users[userIndex];

      if (role === 'Student') {
        if (name) user.name = name;
        if (phone) user.phone = phone;
        if (college) user.college = college;
        if (degree) user.degree = degree;
        
        if (skills) {
          user.skills = Array.isArray(skills) 
            ? skills 
            : typeof skills === 'string'
              ? skills.split(',').map(s => s.trim())
              : [];
        }
        
        if (profileImageUrl) user.profileImage = profileImageUrl;
        if (resumeUrl) user.resume = resumeUrl;
      } else if (role === 'Company') {
        if (companyName) user.companyName = companyName;
        if (website) user.website = website;
        if (location) user.location = location;
        if (description) user.description = description;
        if (logoUrl) user.logo = logoUrl;
      }

      saveMockData(db);
      
      const { password: _, ...userWithoutPassword } = user;
      return res.json({ message: 'Profile updated successfully!', user: userWithoutPassword });
    } else {
      // MongoDB Mode
      if (role === 'Student') {
        let student = await Student.findById(userId);
        if (!student) return res.status(404).json({ message: 'Student not found' });

        if (name) student.name = name;
        if (phone) student.phone = phone;
        if (college) student.college = college;
        if (degree) student.degree = degree;
        
        if (skills) {
          student.skills = Array.isArray(skills) 
            ? skills 
            : typeof skills === 'string'
              ? skills.split(',').map(s => s.trim())
              : [];
        }

        if (profileImageUrl) student.profileImage = profileImageUrl;
        if (resumeUrl) student.resume = resumeUrl;

        await student.save();
        
        const responseUser = {
          _id: student._id,
          name: student.name,
          email: student.email,
          role: 'Student',
          phone: student.phone,
          college: student.college,
          degree: student.degree,
          skills: student.skills,
          resume: student.resume,
          profileImage: student.profileImage
        };

        return res.json({ message: 'Profile updated successfully!', user: responseUser });
      } else if (role === 'Company') {
        let company = await Company.findById(userId);
        if (!company) return res.status(404).json({ message: 'Company not found' });

        if (companyName) company.companyName = companyName;
        if (website) company.website = website;
        if (location) company.location = location;
        if (description) company.description = description;
        if (logoUrl) company.logo = logoUrl;

        await company.save();

        const responseUser = {
          _id: company._id,
          companyName: company.companyName,
          email: company.email,
          role: 'Company',
          website: company.website,
          location: company.location,
          description: company.description,
          logo: company.logo
        };

        return res.json({ message: 'Profile updated successfully!', user: responseUser });
      }
    }
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error updating profile' });
  }
};

// Admin only: Get all students
exports.getStudents = async (req, res) => {
  try {
    if (global.useMockDB) {
      const db = getMockData();
      const students = db.users.filter(u => u.role === 'Student').map(u => {
        const { password: _, ...rest } = u;
        return rest;
      });
      return res.json(students);
    } else {
      const students = await Student.find().select('-password').sort({ createdAt: -1 });
      return res.json(students);
    }
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ message: 'Server error retrieving students list' });
  }
};

// Admin only: Get all companies
exports.getCompanies = async (req, res) => {
  try {
    if (global.useMockDB) {
      const db = getMockData();
      const companies = db.users.filter(u => u.role === 'Company').map(u => {
        const { password: _, ...rest } = u;
        return rest;
      });
      return res.json(companies);
    } else {
      const companies = await Company.find().select('-password').sort({ createdAt: -1 });
      return res.json(companies);
    }
  } catch (error) {
    console.error('Get companies error:', error);
    res.status(500).json({ message: 'Server error retrieving companies list' });
  }
};

// Admin only: Delete user profile
exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    if (global.useMockDB) {
      const db = getMockData();
      const userIndex = db.users.findIndex(u => u._id === id);
      
      if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
      }

      const user = db.users[userIndex];
      db.users.splice(userIndex, 1);

      if (user.role === 'Student') {
        db.applications = db.applications.filter(app => app.studentId !== id);
      } else if (user.role === 'Company') {
        const companyInternships = db.internships.filter(item => item.company === id);
        const internshipIds = companyInternships.map(item => item._id);
        db.internships = db.internships.filter(item => item.company !== id);
        db.applications = db.applications.filter(app => !internshipIds.includes(app.internshipId));
      }

      saveMockData(db);
      return res.json({ message: 'User deleted successfully!' });
    } else {
      // Find and delete student
      let user = await Student.findById(id);
      if (user) {
        await Student.findByIdAndDelete(id);
        await Application.deleteMany({ studentId: id });
        return res.json({ message: 'Student user deleted successfully!' });
      }

      user = await Company.findById(id);
      if (user) {
        await Company.findByIdAndDelete(id);
        const internships = await Internship.find({ company: id }).select('_id');
        const internshipIds = internships.map(i => i._id);
        await Internship.deleteMany({ company: id });
        await Application.deleteMany({ internshipId: { $in: internshipIds } });
        return res.json({ message: 'Company user deleted successfully!' });
      }

      return res.status(404).json({ message: 'User profile not found' });
    }
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Server error deleting user profile' });
  }
};

// Admin only: Get overall system stats
exports.getAnalytics = async (req, res) => {
  try {
    if (global.useMockDB) {
      const db = getMockData();
      const totalStudents = db.users.filter(u => u.role === 'Student').length;
      const totalCompanies = db.users.filter(u => u.role === 'Company').length;
      const totalInternships = db.internships.length;
      const totalApplications = db.applications.length;
      
      const pendingApps = db.applications.filter(a => a.status === 'Pending').length;
      const acceptedApps = db.applications.filter(a => a.status === 'Accepted').length;
      const rejectedApps = db.applications.filter(a => a.status === 'Rejected').length;

      // Group internships by mode
      const modesCount = { Remote: 0, Hybrid: 0, Onsite: 0 };
      db.internships.forEach(item => {
        if (modesCount[item.mode] !== undefined) {
          modesCount[item.mode]++;
        }
      });

      return res.json({
        counts: {
          students: totalStudents,
          companies: totalCompanies,
          internships: totalInternships,
          applications: totalApplications
        },
        applicationStats: {
          pending: pendingApps,
          accepted: acceptedApps,
          rejected: rejectedApps
        },
        modes: modesCount
      });
    } else {
      // MongoDB Mode
      const studentsCount = await Student.countDocuments();
      const companiesCount = await Company.countDocuments();
      const internshipsCount = await Internship.countDocuments();
      const applicationsCount = await Application.countDocuments();

      const pending = await Application.countDocuments({ status: 'Pending' });
      const accepted = await Application.countDocuments({ status: 'Accepted' });
      const rejected = await Application.countDocuments({ status: 'Rejected' });

      const remote = await Internship.countDocuments({ mode: 'Remote' });
      const hybrid = await Internship.countDocuments({ mode: 'Hybrid' });
      const onsite = await Internship.countDocuments({ mode: 'Onsite' });

      return res.json({
        counts: {
          students: studentsCount,
          companies: companiesCount,
          internships: internshipsCount,
          applications: applicationsCount
        },
        applicationStats: {
          pending,
          accepted,
          rejected
        },
        modes: {
          Remote: remote,
          Hybrid: hybrid,
          Onsite: onsite
        }
      });
    }
  } catch (error) {
    console.error('Analytics fetch error:', error);
    res.status(500).json({ message: 'Server error generating analytics statistics' });
  }
};
