import {useEffect, useState} from "react";
import HomePage from "./pages/HomePage.jsx";
import {Route, Routes} from "react-router";
import AboutPage from "./pages/AboutPage.jsx";
import Header from "./components/Header.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import CoinDetailPage from "./pages/CoinDetailPage.jsx";

const API_URL = import.meta.env.VITE_API_URL;

function App() {

    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [limit, setLimit] = useState(10);
    const [filter, setFilter] = useState('');
    const [sortBy, setSortBy] = useState('market_cap_desc');

    useEffect(() => {
        const load = async () => {
            try {
                const res = await fetch(`${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`);
                if (!res.ok) throw new Error('Could not fetch coins')
                const data = await res.json();
                setCoins(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        load();
    }, [limit]);


    return (
        <>
            <Header/>
            <Routes>
                <Route path="/" element={<HomePage
                    coins={coins}
                    limit={limit}
                    filter={filter}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    setLimit={setLimit}
                    setFilter={setFilter}
                    loading={loading}
                    error={error}
                />}/>
                <Route path="/about" element={<AboutPage/>}/>
                <Route path="/coin/:id" element={<CoinDetailPage/>}/>
                <Route path="*" element={<NotFoundPage/>}/>
            </Routes>
        </>
    )
}

export default App
