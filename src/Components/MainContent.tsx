import AnimeCard from "./Cards";
import type { FormEvent, ChangeEvent } from "react";
import type {Anime} from "./Types/Anime.tsx"
type MainContentProps = {
    HandleSearch: (e: FormEvent<HTMLFormElement>) => void;
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;
    animeList: Anime[];
    recentAnime: Anime[];
    showRecent: boolean;
};

function MainContent({
                         HandleSearch,
                         search,
                         setSearch,
                         animeList,
                         recentAnime,
                         showRecent
                     }: MainContentProps) {
    /*Search*/
    return (
        <main>
            <div className="main-head">
                <form className="search-box" onSubmit={HandleSearch}>
                    <input
                        type="search"
                        placeholder="Search for an Anime..."
                        required
                        value={search}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setSearch(e.target.value)
                        }
                    />
                </form>
            </div>

            {!showRecent && (
                <section>
                    <div className="anime-list">
                        {animeList.map((anime) => (
                            <AnimeCard
                                key={anime.mal_id}
                                anime={anime}
                            />
                        ))}
                    </div>
                </section>
            )}

            {showRecent && (
                <section>
                    <h2 className="recent">✨ Checkout Latest Anime ✨</h2>
                    <div className="anime-list">
                        {recentAnime.map((anime) => (
                            <AnimeCard
                                key={anime.mal_id}
                                anime={anime}
                            />
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}

export default MainContent;