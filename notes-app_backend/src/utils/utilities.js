

const attachCookiesToResponse = (res, token) => {
  res.cookie('token', token, {
    httpOnly: true,
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
    secure: true,
    signed: true,
    sameSite: 'lax'
  });
};

module.exports = {
    attachCookiesToResponse,
};