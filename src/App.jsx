import Profile from "./components/Profile";
import { ThemeProvider } from "./contexts/ThemeContext";

function App() {

  return (
    <ThemeProvider>
      <Profile />
    </ThemeProvider>
  );
}

export default App