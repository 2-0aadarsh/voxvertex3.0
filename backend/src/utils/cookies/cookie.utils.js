import 'dotenv/config';

// Detect production environment
const isProd = process.env.NODE_ENV === 'production';
const isHttps = process.env.NODE_ENV === 'production';

console.log('🍪 Cookie Environment:', { isProd, isHttps, nodeEnv: process.env.NODE_ENV });

/**
 * Cookie configuration for different environments
 */
const getCookieConfig = (maxAge) => ({
  httpOnly: true,
  secure: isHttps, // true in production (HTTPS required)
  sameSite: isProd ? "none" : "lax", // "none" for cross-origin in production
  maxAge,
  path: '/',
  domain: isProd ? process.env.COOKIE_DOMAIN : undefined
});

/**
 * Set refresh token cookie (7 days)
 */
export const setRefreshTokenCookie = (res, token) => {
  const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days
  res.cookie("refreshToken", token, getCookieConfig(maxAge));
};

/**
 * Set access token cookie (15 minutes) - NOT httpOnly for Socket.IO access
 */
export const setAccessTokenCookie = (res, token) => {
  const maxAge = 15 * 60 * 1000; // 15 minutes
  console.log('🍪 Setting access token cookie with config:', { 
    secure: isHttps, 
    sameSite: isProd ? "none" : "lax",
    domain: isProd ? process.env.COOKIE_DOMAIN : undefined
  });
  
  res.cookie("accessToken", token, {
    httpOnly: false, // Allow JavaScript access for Socket.IO
    secure: isHttps, // true in production (HTTPS required)
    sameSite: isProd ? "none" : "lax", // "none" for cross-origin in production
    maxAge,
    path: '/',
    domain: isProd ? process.env.COOKIE_DOMAIN : undefined
  });
};

/**
 * Set user role cookie (non-httpOnly for client access)
 */
export const setUserRoleCookie = (res, role) => {
  const maxAge = 24 * 60 * 60 * 1000; // 24 hours
  console.log('🍪 Setting user role cookie with config:', { 
    secure: isHttps, 
    sameSite: isProd ? "none" : "lax",
    domain: isProd ? process.env.COOKIE_DOMAIN : undefined
  });
  
  res.cookie("userRole", role, {
    httpOnly: false, // Allow client-side access
    secure: isHttps, // true in production (HTTPS required)
    sameSite: isProd ? "none" : "lax", // "none" for cross-origin in production
    maxAge,
    path: '/',
    domain: isProd ? process.env.COOKIE_DOMAIN : undefined
  });
};

/**
 * Set both tokens at once
 */
export const setAuthCookies = (res, tokens) => {
  setAccessTokenCookie(res, tokens.accessToken);
  setRefreshTokenCookie(res, tokens.refreshToken);
};

/**
 * Set all authentication cookies including user role
 */
export const setAllAuthCookies = (res, tokens, user) => {
  setAccessTokenCookie(res, tokens.accessToken);
  setRefreshTokenCookie(res, tokens.refreshToken);
  if (user && user.role) {
    setUserRoleCookie(res, user.role);
  }
};

/**
 * Clear authentication cookies
 */
export const clearAuthCookies = (res) => {
  console.log('🍪 Starting to clear authentication cookies...');
  
  const clearConfig = {
    httpOnly: true,
    secure: isHttps, // true in production (HTTPS required)
    sameSite: isProd ? "none" : "lax", // "none" for cross-origin in production
    path: '/',
    domain: isProd ? process.env.COOKIE_DOMAIN : undefined
  };
  
  // Clear backend cookies
  console.log('🍪 Clearing backend cookies: accessToken, refreshToken');
  res.clearCookie("accessToken", {
    httpOnly: false, // Match the setting used when setting the cookie
    secure: isHttps,
    sameSite: isProd ? "none" : "lax",
    path: '/',
    domain: isProd ? process.env.COOKIE_DOMAIN : undefined
  });
  res.clearCookie("refreshToken", clearConfig);
  
  // Clear frontend cookies (non-httpOnly)
  const frontendClearConfig = {
    secure: isHttps,
    sameSite: isProd ? "none" : "lax",
    path: '/',
    domain: isProd ? process.env.COOKIE_DOMAIN : undefined
  };
  
  console.log('🍪 Clearing frontend cookies: token, userRole');
  res.clearCookie("token", frontendClearConfig);
  res.clearCookie("userRole", frontendClearConfig);
  
  console.log('✅ All authentication cookies cleared');
};

/**
 * Set user preference cookie (non-httpOnly for client access)
 */
export const setUserPreferenceCookie = (res, preferences) => {
  res.cookie("userPreferences", JSON.stringify(preferences), {
    secure: isHttps, // true in production (HTTPS required)
    sameSite: isProd ? "none" : "lax", // "none" for cross-origin in production
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    path: '/',
    domain: isProd ? process.env.COOKIE_DOMAIN : undefined
  });
};

/**
 * Set theme cookie
 */
export const setThemeCookie = (res, theme) => {
  res.cookie("theme", theme, {
    secure: isHttps, // true in production (HTTPS required)
    sameSite: isProd ? "none" : "lax", // "none" for cross-origin in production
    maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year
    path: '/',
    domain: isProd ? process.env.COOKIE_DOMAIN : undefined
  });
};

// Legacy functions for backward compatibility
export const setAuthRefreshCookie = setRefreshTokenCookie;
export const setAuthAccessCookie = setAccessTokenCookie;