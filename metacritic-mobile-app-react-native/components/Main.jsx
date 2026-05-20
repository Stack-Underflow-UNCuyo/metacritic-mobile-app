import { useEffect, useState } from "react";
import { FlatList, View, ActivityIndicator, Text } from "react-native"; // + Text
import { getLatestGames } from "../lib/metacritic";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AnimatedGameCard } from "./GameCard";
import { Logo } from "./Logo";

export function Main() {
    const [games, setGames] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const insets = useSafeAreaInsets();


    useEffect(() => {
        getLatestGames()
        .then((games) => setGames(games))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }, []);

    return (
        <View style={{ flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ marginBottom: 20 }}>
            <Logo />
        </View>
            {loading ? (
                <ActivityIndicator color={"#fff"} size={"large"} />
            ) : error ? (
                <Text style={{ color: "red" }}>{error}</Text>
            ) : (
                <FlatList
                    data={games}
                    keyExtractor={(game) => game.slug}
                    renderItem={({ item, index }) => (
                        <AnimatedGameCard game={item} index={index} />
                    )}
                />
            )}
        </View>
    );
}