import { Header } from "./Components/Header";
import { Sidebar } from "./Components/Sidebar";
import MainContent from "./Components/MainContent";
import { useState, useEffect} from "react";
import type {FormEvent} from "react";
import "./assets/css/App.css";
import type { Anime } from "./Components/Types/Anime.tsx";
// import {HashRouter as router,Routes,Route} from  "react-router-dom"

interface JikanResponse {
    data: Anime[];
}

function App() {
    const [animeList, setAnimeList] = useState<Anime[]>([]);
    const [topAnime, setTopAnime] = useState<Anime[]>([]);
    const [search, setSearch] = useState<string>("");
    const [recentAnime, setRecentAnime] = useState<Anime[]>([])

    const fetchAnime = async (query: string): Promise<void> => {
        try {
            if (!query.trim()) return;

            const res = await fetch(
                `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=10`
            );

            const data: JikanResponse = await res.json();
            setAnimeList(data.data || []);
        } catch (err) {
            console.error("Error fetching anime:", err);
        }
    };

    ``
    const getTopAnime = async (): Promise<void> => {
        try {
            const res = await fetch("https://api.jikan.moe/v4/top/anime?filter=bypopularity");
            const data: JikanResponse = await res.json();
            setTopAnime(data.data.slice(0, 10));
        } catch (err) {
            console.error("Error fetching top anime:", err);
        }
    };

    const getRecentAnime = async (): Promise<void> => {
        try {
            const res = await fetch("https://api.jikan.moe/v4/seasons/now");
            const data: JikanResponse = await res.json();
            setRecentAnime(data.data.slice(0, 9));
        } catch (err) {
            console.error("Error fetching recent anime:", err);
        }
    };

    const handleSearch = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        fetchAnime(search);
    };

    useEffect(() => {
        getTopAnime();
        getRecentAnime();
    }, []);

    return (
        <>
            <Header />
            <div className="content-wrap">
                <Sidebar topAnime={topAnime} />

                <MainContent
                    HandleSearch={handleSearch}
                    search={search}
                    animeList={animeList}
                    setSearch={setSearch}
                    recentAnime={recentAnime}
                    showRecent={animeList.length === 0}
                />
            </div>
        </>
    );
}

export default App;