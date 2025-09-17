const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dataPath = path.join(__dirname, '../data/users.json');

// Read users from JSON file
const readUsers = () => {
  try {
    if (!fs.existsSync(dataPath)) {
      fs.writeFileSync(dataPath, '[]');
      return [];
    }
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading users:', error);
    return [];
  }
};

// Write users to JSON file
const writeUsers = (users) => {
  try {
    fs.writeFileSync(dataPath, JSON.stringify(users, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing users:', error);
    return false;
  }
};

// Find user by email
const findUserByEmail = (email) => {
  const users = readUsers();
  return users.find(user => user.email === email);
};

// Find user by ID
const findUserById = (id) => {
  const users = readUsers();
  return users.find(user => user.id === id);
};

// Create new user
const createUser = async (userData) => {
  const users = readUsers();
  
  // Check if user already exists
  if (findUserByEmail(userData.email)) {
    throw new Error('User already exists with this email');
  }

  // Hash password
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(userData.password, saltRounds);

  // Create new user object
  const newUser = {
    id: Date.now().toString(), // Simple ID generation
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    password: hashedPassword,
    createdAt: new Date().toISOString()
  };

  // Add user to array
  users.push(newUser);

  // Write back to file
  if (writeUsers(users)) {
    // Return user without password
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  } else {
    throw new Error('Failed to save user');
  }
};

// Verify user credentials
const verifyUser = async (email, password) => {
  const user = findUserByEmail(email);
  if (!user) {
    return null;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return null;
  }

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

// Get user profile by ID
const getUserProfile = (id) => {
  const user = findUserById(id);
  if (!user) {
    return null;
  }

  // Return user without password
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

module.exports = {
  createUser,
  verifyUser,
  getUserProfile,
  findUserByEmail,
  findUserById
};
