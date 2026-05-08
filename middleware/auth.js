// Check if a user is logged in
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next(); // Proceed to the next function (the route)
  }
  req.flash('error', 'Please log in to view this resource');
  res.redirect('/login');
};

// Check if the logged-in user is an Admin
const isAdmin = (req, res, next) => {
  if (req.isAuthenticated() && req.user.role === 'admin') {
    return next();
  }
  req.flash('error', 'Access denied. Admins only.');
  res.redirect('/dashboard');
};

module.exports = {isAuthenticated,isAdmin}