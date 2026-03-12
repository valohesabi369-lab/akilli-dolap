import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Capacitor sadece native ortamda çalışır, web'de crash yaratır
const requestNotificationPermission = async () => {
  try {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    await LocalNotifications.requestPermissions();
  } catch (e) {
    // Web ortamında sessizce geç
  }
};

requestNotificationPermission();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);