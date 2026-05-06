import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useShallow } from "zustand/react/shallow";
import useStore from "../../store/useStore";
import TickerCard from "../TickerCard";
import ConnectionBar from "../ConnectionBar";

const TickerList = () => {
    const symbols = useStore(useShallow(state => Object.keys(state.tickers)));
    const isConnected = useStore(useShallow(state => state.isConnected));

    return (
        <View style={styles.container}>
            <ConnectionBar isConnected={isConnected} />
            <FlatList
                data={symbols}
                keyExtractor={(item) => item}
                renderItem={({ item }) => <TickerCard symbol={item} />}
            />
        </View>
    );
}
export default TickerList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
    },
});