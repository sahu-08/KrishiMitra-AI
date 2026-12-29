import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Auth from './pages/Auth.jsx';
import Chat from './pages/Chat.jsx';
import Disease from './pages/Disease.jsx';
import Home from './pages/Home.jsx';
import Recommend from './pages/Recommend.jsx';
export default function App() {
    return (
        <div className="app-shell">
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/recommend" element={<Recommend />} />
                    <Route path="/chat" element={<Chat />} />
                    <Route path="/disease" element={<Disease />} />
                </Routes>
            </main>
        </div>
    );
}
