import React, {useEffect, useState} from 'react';
import {Link, useParams} from "react-router";
import Spinner from "../components/Spinner.jsx";
import CoinChart from "../components/CoinChart.jsx";

const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinDetailPage = () => {

    const {id} =  useParams();

    const [coin, setCoin] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const load = async () => {
            try {
                const resp = await fetch(`${API_URL}/${id}`)
                if (!resp.ok) {
                    throw new Error("Coin not found.");
                }
                const data = await resp.json();
                setCoin(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [id]);

    // console.log(coin);

    return (
        <div className="coin-details-container">
            <Link to="/">Back to Home</Link>

            <h1 className="coin-details-title">
                {coin ? `${coin.name} (${coin.symbol.toUpperCase()})` : 'Coin details'}
            </h1>

            {loading && <Spinner />}
            {error && (<div className="error">Error: {error.message}</div>)}

            {!loading && !error && (
                <>
                    <img src={coin.image.large}
                    alt={coin.name}
                    className="coin-details-image"/>
                    <p>
                        {coin.description.en.split('.')[0] + '.'}
                    </p>
                    <div className="coin-details-info">
                        <h3>Rank: #{coin.market_cap_rank}</h3>
                        <h3>
                            Current price: ${coin.market_data.current_price.usd.toLocaleString()}
                        </h3>
                        <h4>Market Cap: {coin.market_data.market_cap.usd.toLocaleString()}</h4>
                        <h4>Last updated: {new Date(coin.last_updated).toLocaleDateString()}</h4>
                    </div>

                    <CoinChart coinId={coin.id} />

                    <div className="coin-details-links">
                        {coin.links.homepage[0] && (
                            <p>
                                <a href={coin.links.homepage[0]} target="_blank">Website</a>
                            </p>
                        )}

                        {coin.links.blockchain_site[0] && (
                            <p>
                                <a href={coin.links.blockchain_site[0]} target="_blank">Blockchain Explorer</a>
                            </p>
                        )}
                    </div>
                </>
            )}

            {!loading && !error && !coin && (
                <p>No data found!</p>
            )}
        </div>
    );
};

export default CoinDetailPage;