import React,{useState,useEffect,createContext} from "react";

import MyNavbar from "./MyNavbar"
// --- 1. UTILITIES & STYLES ---

// We inject the CSS and Bootstrap link dynamically so it works in this preview environment
const StyleInjector = () => {
  useEffect(() => {
 
    const link = document.createElement("link");
    link.href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);


    const style = document.createElement("style");
    style.innerHTML = `
      :root {
        /* Default (Dark) Variables */
        --bg-primary: #0b0d17;
        --bg-secondary: #16213e;
        --bg-tertiary: #1a1a2e;
        --text-primary: #ffffff;
        --titlecolor:#ffffff;
       --optioncolor:#ffffff8c;
        --text-secondary: rgba(255, 255, 255, 0.5);
        --border-color: #2c3e50;
        --custom-info: #D0D6F9; /* Your requested color */
        --card-shadow: 0 10px 20px rgba(0,0,0,0.5);
        --overlay-bg: rgba(11, 13, 23, 0.95);
      }

      [data-theme="light"] {
        --bg-primary: #f8f9fa;
        --bg-secondary: #ffffff;
        --bg-tertiary: #e9ecef;
        --text-primary: #212529;
        --text-secondary: #6c757d;
        --border-color: #dee2e6;
        --optioncolor:#0b0d17;
        --titlecolor:#0b0d17;
        /* In light mode, we might want a slightly darker shade for text legibility, 
           but per instructions we keep the exact hex for the "info" overrides. */
        --card-shadow: 0 10px 20px rgba(0,0,0,0.1);
        --overlay-bg: rgba(255, 255, 255, 0.95);
      }
    .apptitle{
    color:var(--titlecolor);
    }
    .Navlink{
    color:var(--optioncolor);
  }
    .pic-of-the-day{
        color:var(--titlecolor);
        text-align:center;
    }
      body {
        background-color: var(--bg-primary);
        color: var(--text-primary);
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        transition: background-color 0.3s ease, color 0.3s ease;
      }

      /* --- OVERRIDES FOR 'INFO' VARIANT TO #D0D6F9 --- */
      
      .text-info {
        color: var(--custom-info) !important;
      }
      
      /* Solid Info Button */
      .btn-info {
        background-color: var(--custom-info) !important;
        border-color: var(--custom-info) !important;
        color: #0b0d17 !important; /* Dark text for contrast */
        font-weight: 600;
      }
      .btn-info:hover {
        background-color: #b0b8e6 !important; /* Slightly darker on hover */
        border-color: #b0b8e6 !important;
      }

      /* Outline Info Button */
      .btn-outline-info {
        color: var(--custom-info) !important;
        border-color: var(--custom-info) !important;
      }
      .btn-outline-info:hover {
        background-color: var(--custom-info) !important;
        color: #0b0d17 !important;
      }

      /* Navbar Override */
      .navbar-custom {
        background-color: var(--overlay-bg) !important;
        border-bottom: 1px solid var(--border-color);
        transition: background-color 0.3s ease;
      }

      /* Scrollbar */
      ::-webkit-scrollbar {
        width: 10px;
      }
      ::-webkit-scrollbar-track {
        background: var(--bg-primary); 
      }
      ::-webkit-scrollbar-thumb {
        background: var(--custom-info); 
        border-radius: 5px;
      }

      .img-hover-container {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        cursor: pointer;
        border-radius: 8px;
        overflow: hidden;
      }
      .img-hover-container:hover {
        transform: scale(1.03);
        z-index: 10;
        box-shadow: 0 10px 20px rgba(91, 192, 222, 0.2);
      }
      
      /* Date picker adjustments */
      [data-theme="dark"] input[type="date"]::-webkit-calendar-picker-indicator {
        filter: invert(1);
        cursor: pointer;
      }
      [data-theme="light"] input[type="date"]::-webkit-calendar-picker-indicator {
        filter: invert(0);
        color:black;
        cursor: pointer;
      } 
      .apptitle{
      color:var(--text-primary);
      }
      
      /* Input fields dynamic styling */
      .form-control {
        background-color: var(--bg-primary);
        color: var(--text-primary);
        border-color: var(--border-color);
      }
      .form-control:focus {
        background-color: var(--bg-primary);
        color: var(--text-primary);
        border-color: var(--custom-info);
        box-shadow: 0 0 0 0.25rem rgba(208, 214, 249, 0.25);
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(link);
      document.head.removeChild(style);
    };
  }, []);
  return null;
};
export const  ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

function App() {
  return (
    
    <div className="App">
      <ThemeProvider>
      <StyleInjector />
        <MyNavbar />
    </ThemeProvider>
    </div>
  );
}

export default App;