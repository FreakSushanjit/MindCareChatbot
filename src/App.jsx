import Home from "./pages/Home";
import Chat from "./components/Chat";
import MoodTracker from "./components/MoodTracker";
import SelfHelp from "./components/SelfHelp";
import Resources from "./components/Resources";
import Navbar from "./components/NavBar.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Chat />
      <MoodTracker />
      <SelfHelp />
      <Resources />
    </>
  );
}

export default App;
