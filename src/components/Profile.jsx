import { useTheme } from '../contexts/ThemeContext';
import { useRef } from 'react';

const Profile = () => {
  const { theme, toggleTheme } = useTheme();
  console.log(theme);

  const inputRef = useRef(null);

  return (
    <>
      <div
        className={`p-4 h-screen w-screen ${
          theme === 'light' ? 'bg-gray-100' : 'bg-gray-800'
        }  ${theme === 'light' ? 'text-blue-900' : 'text-blue-100'}`}
      >
        <h3>Profile</h3>
        <button
          className="px-2 py-1 rounded-sm bg-blue-500 hover:bg-blue-700 cursor-pointer"
          onClick={toggleTheme}
        >
          Toggle Theme
        </button>
      </div>
      <div>
        <input ref={inputRef} type="text" placeholder="Enter your name" />
        <input type="text" placeholder="FFFFFFFF" />
        <button
          onClick={() => {
            console.log(inputRef.current.value);
          }}
        >
          Submit
        </button>
      </div>
    </>
  );
};

export default Profile;
