import React, { createContext, useContext, useState } from 'react';


const EventLogger = createContext();

export const useEventLogger = () => useContext(EventLogger);

export const EventLoggerProvider = ({ children }) => {
  const [events, setEvents] = useState([]);

  const logEvent = (action, details = {}) => {
    setEvents(prev => [
      ...prev,
      {
        timestamp: new Date().toISOString(),
        action,
        ...details,
      },
    ]);
  };

  return (
    <EventLogger.Provider value={{ events, logEvent }}>
      {children}
    </EventLogger.Provider>
  );
};
