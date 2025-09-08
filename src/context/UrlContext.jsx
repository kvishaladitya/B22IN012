import React, { createContext, useContext, useState, useEffect } from 'react';


const LinkStore = createContext();

export const useLinkStore = () => useContext(LinkStore);

function generateShortcode(existingShortcodes) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code;
  do {
    code = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  } while (existingShortcodes.has(code));
  return code;
}


export const LinkStoreProvider = ({ children }) => {
  // Load URLs from localStorage if available
  const [urls, setUrls] = useState(() => {
    const stored = localStorage.getItem('shortened_urls');
    return stored ? JSON.parse(stored) : [];
  });

  // Save URLs to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('shortened_urls', JSON.stringify(urls));
  }, [urls]);

  const addUrl = (originalUrl, validity, customCode) => {
    const now = Date.now();
    const expiry = now + (validity ? validity * 60000 : 30 * 60000);
    const existingShortcodes = new Set(urls.map(u => u.shortcode));
    let shortcode = customCode || generateShortcode(existingShortcodes);
    if (existingShortcodes.has(shortcode)) {
      throw new Error('Shortcode already exists');
    }
    setUrls(prev => [
      ...prev,
      {
        originalUrl,
        shortcode,
        createdAt: now,
        expiry,
        clicks: 0,
        clickDetails: [],
      },
    ]);
    return shortcode;
  };

  const recordClick = (shortcode, clickData) => {
    setUrls(prev => prev.map(u =>
      u.shortcode === shortcode
        ? { ...u, clicks: u.clicks + 1, clickDetails: [...u.clickDetails, clickData] }
        : u
    ));
  };

  return (
    <LinkStore.Provider value={{ urls, addUrl, recordClick }}>
      {children}
    </LinkStore.Provider>
  );
};
