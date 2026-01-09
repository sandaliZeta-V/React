import logo from './logo.svg';
import './App.css';
import Day2 from "./day_2";
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import UserCard from './components/UserCard';
import UserList from './components/UserList';

function App() {
  return (
      <div className="page-container">
        <Header />

        <div className="main-layout">
        <Sidebar />
        <Day2 />
        <UserCard name = "Maya" age = {24} city = "Pune" />
        <UserList />
        </div>

      <Footer />
    </div> 
  );
}

export default App;
