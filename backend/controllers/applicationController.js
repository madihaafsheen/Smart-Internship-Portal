const Application = require('../models/Application');
const Internship = require('../models/Internship');
const Student = require('../models/Student');
const Company = require('../models/Company');
const { getMockData, saveMockData } = require('../config/db');

// Apply for an internship (Student only)
exports.applyForInternship = async (req, res) => {
  const { internshipId } = req.body;
  const studentId = req.user.id;

  if (!internshipId) {
    return res.status(400).json({ message: 'Internship ID is required' });
  }

  try {
    if (global.useMockDB) {
      const db = getMockData();
      
      // Check if internship exists
      const internship = db.internships.find(item => item._id === internshipId);
      if (!internship) {
        return res.status(404).json({ message: 'Internship not found' });
      }

      // Check if student already applied
      const alreadyApplied = db.applications.find(
        app => app.studentId === studentId && app.internshipId === internshipId
      );
      if (alreadyApplied) {
        return res.status(400).json({ message: 'You have already applied for this internship' });
      }

      const newId = 'mock_app_' + Date.now();
      const newApplication = {
        _id: newId,
        studentId,
        internshipId,
        status: 'Pending',
        appliedDate: new Date().toISOString()
      };

      db.applications.push(newApplication);
      saveMockData(db);

      return res.status(201).json({
        message: 'Applied successfully!',
        application: newApplication
      });
    } else {
      // MongoDB Mode
      const internship = await Internship.findById(internshipId);
      if (!internship) {
        return res.status(404).json({ message: 'Internship not found' });
      }

      const alreadyApplied = await Application.findOne({ studentId, internshipId });
      if (alreadyApplied) {
        return res.status(400).json({ message: 'You have already applied for this internship' });
      }

      const application = new Application({
        studentId,
        internshipId
      });

      await application.save();
      return res.status(201).json({
        message: 'Applied successfully!',
        application
      });
    }
  } catch (error) {
    console.error('Apply internship error:', error);
    res.status(500).json({ message: 'Server error while submitting application' });
  }
};

// Get list of applications based on role (Student, Company, Admin)
exports.getApplications = async (req, res) => {
  const userId = req.user.id;
  const role = req.user.role;

  try {
    if (global.useMockDB) {
      const db = getMockData();
      let list = [];

      if (role === 'Student') {
        // Find applications by this student
        list = db.applications.filter(app => app.studentId === userId);
      } else if (role === 'Company') {
        // Find internships belonging to this company
        const companyInternships = db.internships.filter(item => item.company === userId);
        const internshipIds = companyInternships.map(item => item._id);
        
        // Find applications matching those internships
        list = db.applications.filter(app => internshipIds.includes(app.internshipId));
      } else if (role === 'Admin') {
        list = db.applications;
      }

      // Hydrate records
      const hydratedList = list.map(app => {
        const studentObj = db.users.find(u => u._id === app.studentId) || {};
        const internshipObj = db.internships.find(item => item._id === app.internshipId) || {};
        const companyObj = db.users.find(u => u._id === internshipObj.company) || {};
        
        return {
          _id: app._id,
          status: app.status,
          appliedDate: app.appliedDate,
          studentId: {
            _id: studentObj._id,
            name: studentObj.name,
            email: studentObj.email,
            phone: studentObj.phone,
            college: studentObj.college,
            degree: studentObj.degree,
            skills: studentObj.skills,
            resume: studentObj.resume,
            profileImage: studentObj.profileImage
          },
          internshipId: {
            _id: internshipObj._id,
            title: internshipObj.title,
            duration: internshipObj.duration,
            stipend: internshipObj.stipend,
            location: internshipObj.location,
            mode: internshipObj.mode,
            company: {
              companyName: companyObj.companyName,
              logo: companyObj.logo
            }
          }
        };
      });

      // Sort by newest appliedDate
      hydratedList.sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));

      return res.json(hydratedList);
    } else {
      // MongoDB Mode
      if (role === 'Student') {
        const apps = await Application.find({ studentId: userId })
          .populate({
            path: 'internshipId',
            populate: { path: 'company', select: 'companyName logo' }
          })
          .sort({ appliedDate: -1 });
        return res.json(apps);
      } else if (role === 'Company') {
        // Find all internships by this company
        const internships = await Internship.find({ company: userId }).select('_id');
        const internshipIds = internships.map(item => item._id);

        const apps = await Application.find({ internshipId: { $in: internshipIds } })
          .populate('studentId', 'name email phone college degree skills resume profileImage')
          .populate('internshipId', 'title duration stipend location mode')
          .sort({ appliedDate: -1 });
        
        return res.json(apps);
      } else if (role === 'Admin') {
        const apps = await Application.find()
          .populate('studentId', 'name email college degree')
          .populate({
            path: 'internshipId',
            populate: { path: 'company', select: 'companyName' }
          })
          .sort({ appliedDate: -1 });
        return res.json(apps);
      }
    }
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ message: 'Server error retrieving applications list' });
  }
};

// Update application status (Company only)
exports.updateApplicationStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'Accepted' or 'Rejected'
  const companyId = req.user.id;

  if (!status || !['Accepted', 'Rejected', 'Pending'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status provided' });
  }

  try {
    if (global.useMockDB) {
      const db = getMockData();
      const appIndex = db.applications.findIndex(app => app._id === id);

      if (appIndex === -1) {
        return res.status(404).json({ message: 'Application not found' });
      }

      const app = db.applications[appIndex];
      const internship = db.internships.find(item => item._id === app.internshipId);

      if (!internship) {
        return res.status(404).json({ message: 'Internship associated with application not found' });
      }

      // Check ownership
      if (internship.company !== companyId) {
        return res.status(403).json({ message: 'Unauthorized action. You do not own this listing.' });
      }

      app.status = status;
      saveMockData(db);

      return res.json({ message: `Application status updated to ${status}!`, application: app });
    } else {
      // MongoDB Mode
      const app = await Application.findById(id);

      if (!app) {
        return res.status(404).json({ message: 'Application not found' });
      }

      const internship = await Internship.findById(app.internshipId);
      if (!internship || internship.company.toString() !== companyId) {
        return res.status(403).json({ message: 'Unauthorized. You do not own this internship.' });
      }

      app.status = status;
      await app.save();

      return res.json({ message: `Application status updated to ${status}!`, application: app });
    }
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ message: 'Server error updating application status' });
  }
};
