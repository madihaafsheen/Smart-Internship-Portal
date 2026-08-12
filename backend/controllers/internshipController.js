const Internship = require('../models/Internship');
const Company = require('../models/Company');
const { getMockData, saveMockData } = require('../config/db');

// Get all internships with search and filters
exports.getInternships = async (req, res) => {
  try {
    const { search, location, mode, minStipend, skills } = req.query;

    if (global.useMockDB) {
      const db = getMockData();
      let list = [...db.internships];

      // Hydrate company details
      list = list.map(item => {
        const companyObj = db.users.find(u => u._id === item.company && u.role === 'Company') || {};
        return {
          ...item,
          company: {
            _id: companyObj._id,
            companyName: companyObj.companyName,
            website: companyObj.website,
            location: companyObj.location,
            logo: companyObj.logo,
            description: companyObj.description
          }
        };
      });

      // Filter by search keyword (title or company name or description)
      if (search) {
        const query = search.toLowerCase();
        list = list.filter(item => 
          item.title.toLowerCase().includes(query) || 
          item.company.companyName.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
        );
      }

      // Filter by location
      if (location) {
        list = list.filter(item => item.location.toLowerCase().includes(location.toLowerCase()));
      }

      // Filter by mode
      if (mode && mode !== 'All') {
        list = list.filter(item => item.mode === mode);
      }

      // Filter by min stipend
      if (minStipend) {
        list = list.filter(item => Number(item.stipend) >= Number(minStipend));
      }

      // Filter by skills
      if (skills) {
        const skillsList = skills.split(',').map(s => s.trim().toLowerCase());
        list = list.filter(item => 
          item.skillsRequired.some(skill => skillsList.includes(skill.toLowerCase()))
        );
      }

      // Return sorted by newest
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      return res.json(list);
    } else {
      // MongoDB Mode
      let query = {};

      if (search) {
        // Find companies matching search first
        const matchedCompanies = await Company.find({
          companyName: { $regex: search, $options: 'i' }
        }).select('_id');
        const companyIds = matchedCompanies.map(c => c._id);

        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { company: { $in: companyIds } }
        ];
      }

      if (location) {
        query.location = { $regex: location, $options: 'i' };
      }

      if (mode && mode !== 'All') {
        query.mode = mode;
      }

      if (minStipend) {
        query.stipend = { $gte: Number(minStipend) };
      }

      if (skills) {
        const skillsList = skills.split(',').map(s => s.trim());
        query.skillsRequired = { $in: skillsList.map(s => new RegExp(s, 'i')) };
      }

      const internships = await Internship.find(query)
        .populate('company', 'companyName website location logo description')
        .sort({ createdAt: -1 });

      return res.json(internships);
    }
  } catch (error) {
    console.error('Get internships error:', error);
    res.status(500).json({ message: 'Server error fetching internships' });
  }
};

// Get single internship by ID
exports.getInternshipById = async (req, res) => {
  const { id } = req.params;
  try {
    if (global.useMockDB) {
      const db = getMockData();
      const internship = db.internships.find(item => item._id === id);
      
      if (!internship) {
        return res.status(404).json({ message: 'Internship not found' });
      }

      const companyObj = db.users.find(u => u._id === internship.company && u.role === 'Company') || {};
      const response = {
        ...internship,
        company: {
          _id: companyObj._id,
          companyName: companyObj.companyName,
          website: companyObj.website,
          location: companyObj.location,
          logo: companyObj.logo,
          description: companyObj.description
        }
      };

      return res.json(response);
    } else {
      // MongoDB Mode
      const internship = await Internship.findById(id).populate('company', 'companyName website location logo description');
      if (!internship) {
        return res.status(404).json({ message: 'Internship not found' });
      }
      return res.json(internship);
    }
  } catch (error) {
    console.error('Get internship detail error:', error);
    res.status(500).json({ message: 'Server error retrieving internship' });
  }
};

// Create new internship listing (Company only)
exports.createInternship = async (req, res) => {
  const { title, description, stipend, duration, location, mode, skillsRequired, lastDate } = req.body;
  const companyId = req.user.id;

  if (!title || !description || !stipend || !duration || !location || !lastDate) {
    return res.status(400).json({ message: 'All required fields must be supplied' });
  }

  try {
    const formattedSkills = Array.isArray(skillsRequired) 
      ? skillsRequired 
      : typeof skillsRequired === 'string' 
        ? skillsRequired.split(',').map(s => s.trim()) 
        : [];

    if (global.useMockDB) {
      const db = getMockData();
      const newId = 'mock_internship_' + Date.now();
      
      const newInternship = {
        _id: newId,
        title,
        company: companyId,
        description,
        stipend: Number(stipend),
        duration,
        location,
        mode: mode || 'Remote',
        skillsRequired: formattedSkills,
        lastDate: new Date(lastDate).toISOString(),
        createdAt: new Date().toISOString()
      };

      db.internships.push(newInternship);
      saveMockData(db);

      // Hydrate with company context before returning
      const companyObj = db.users.find(u => u._id === companyId) || {};
      const response = {
        ...newInternship,
        company: {
          _id: companyObj._id,
          companyName: companyObj.companyName,
          website: companyObj.website,
          location: companyObj.location,
          logo: companyObj.logo
        }
      };

      return res.status(201).json(response);
    } else {
      // MongoDB Mode
      const internship = new Internship({
        title,
        company: companyId,
        description,
        stipend: Number(stipend),
        duration,
        location,
        mode: mode || 'Remote',
        skillsRequired: formattedSkills,
        lastDate: new Date(lastDate)
      });

      await internship.save();
      const populated = await internship.populate('company', 'companyName website location logo');
      return res.status(201).json(populated);
    }
  } catch (error) {
    console.error('Create internship error:', error);
    res.status(500).json({ message: 'Server error creating internship listing' });
  }
};

// Update internship listing
exports.updateInternship = async (req, res) => {
  const { id } = req.params;
  const { title, description, stipend, duration, location, mode, skillsRequired, lastDate } = req.body;
  const userId = req.user.id;

  try {
    const formattedSkills = Array.isArray(skillsRequired) 
      ? skillsRequired 
      : typeof skillsRequired === 'string' 
        ? skillsRequired.split(',').map(s => s.trim()) 
        : undefined;

    if (global.useMockDB) {
      const db = getMockData();
      const internship = db.internships.find(item => item._id === id);
      
      if (!internship) {
        return res.status(404).json({ message: 'Internship listing not found' });
      }

      // Check ownership (or Admin)
      if (internship.company !== userId && req.user.role !== 'Admin') {
        return res.status(403).json({ message: 'Unauthorized. You do not own this listing.' });
      }

      if (title) internship.title = title;
      if (description) internship.description = description;
      if (stipend !== undefined) internship.stipend = Number(stipend);
      if (duration) internship.duration = duration;
      if (location) internship.location = location;
      if (mode) internship.mode = mode;
      if (formattedSkills) internship.skillsRequired = formattedSkills;
      if (lastDate) internship.lastDate = new Date(lastDate).toISOString();

      saveMockData(db);

      const companyObj = db.users.find(u => u._id === internship.company) || {};
      const response = {
        ...internship,
        company: {
          _id: companyObj._id,
          companyName: companyObj.companyName,
          website: companyObj.website,
          location: companyObj.location,
          logo: companyObj.logo
        }
      };

      return res.json(response);
    } else {
      // MongoDB Mode
      let internship = await Internship.findById(id);
      
      if (!internship) {
        return res.status(404).json({ message: 'Internship listing not found' });
      }

      // Check ownership (or Admin)
      if (internship.company.toString() !== userId && req.user.role !== 'Admin') {
        return res.status(403).json({ message: 'Unauthorized. You do not own this listing.' });
      }

      const updates = {
        title,
        description,
        stipend: stipend !== undefined ? Number(stipend) : undefined,
        duration,
        location,
        mode,
        lastDate: lastDate ? new Date(lastDate) : undefined
      };

      if (formattedSkills) updates.skillsRequired = formattedSkills;

      // Clean undefined keys
      Object.keys(updates).forEach(key => updates[key] === undefined && delete updates[key]);

      const updated = await Internship.findByIdAndUpdate(id, { $set: updates }, { new: true })
        .populate('company', 'companyName website location logo');

      return res.json(updated);
    }
  } catch (error) {
    console.error('Update internship error:', error);
    res.status(500).json({ message: 'Server error updating internship listing' });
  }
};

// Delete internship listing
exports.deleteInternship = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    if (global.useMockDB) {
      const db = getMockData();
      const index = db.internships.findIndex(item => item._id === id);

      if (index === -1) {
        return res.status(404).json({ message: 'Internship listing not found' });
      }

      const internship = db.internships[index];

      // Check ownership (or Admin)
      if (internship.company !== userId && req.user.role !== 'Admin') {
        return res.status(403).json({ message: 'Unauthorized. You do not own this listing.' });
      }

      db.internships.splice(index, 1);
      
      // Also delete any applications for this internship
      db.applications = db.applications.filter(app => app.internshipId !== id);

      saveMockData(db);
      return res.json({ message: 'Internship listing deleted successfully' });
    } else {
      // MongoDB Mode
      const internship = await Internship.findById(id);

      if (!internship) {
        return res.status(404).json({ message: 'Internship listing not found' });
      }

      // Check ownership (or Admin)
      if (internship.company.toString() !== userId && req.user.role !== 'Admin') {
        return res.status(403).json({ message: 'Unauthorized. You do not own this listing.' });
      }

      await Internship.findByIdAndDelete(id);
      
      // Delete applications associated with it
      const Application = require('../models/Application');
      await Application.deleteMany({ internshipId: id });

      return res.json({ message: 'Internship listing deleted successfully' });
    }
  } catch (error) {
    console.error('Delete internship error:', error);
    res.status(500).json({ message: 'Server error deleting internship listing' });
  }
};
