const jwt = require('jsonwebtoken');

const generateAccessToken = (user) => {
  return jwt.sign(
    {
      id: user._id, role: user.role,

    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "7d", algorithm: 'HS256', issuer: 'notes-app',
      audience: 'notes-app-react',
    }
  );
};

const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      id: user._id,


    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: "30d", algorithm: 'HS256', issuer: 'notes-app',
      audience: 'notes-app-react',
    }
  );
};

const verifyAccessToken = (token) => {
  return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, {
    algorithms: ['HS256'],
    issuer: 'notes-app',
    audience: 'notes-app-react',
  });
};

const verifyRefreshToken = (token) => {
  return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET, {
    algorithms: ['HS256'], issuer: 'notes-app',
    audience: 'notes-app-react',
  });
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken
};