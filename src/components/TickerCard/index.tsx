import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import useStore from '../../store/useStore';

const TickerCard = ({ symbol }: { symbol: string }) => {
    const ticker = useStore(state => state.tickers[symbol]);
    if (!ticker) return null;

    const { price, percentChange, isPositive } = ticker;
    const setSelectedSymbol = useStore(state => state.setSelectedSymbol);

    const handlePress = () => {
        console.log('Opening symbol:', symbol);
        setSelectedSymbol(symbol);
    };

    return (
        <TouchableOpacity onPress={handlePress}>
            <View style={styles.card}>
                <Text style={styles.symbol}>{symbol}</Text>
                <Text style={styles.price}>${price.trim()}</Text>
                <Text style={[styles.percent, { color: isPositive ? 'green' : 'red' }]}>
                    {percentChange}%
                </Text>
            </View>
        </TouchableOpacity>
    );
};

export default memo(TickerCard);

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 15,
        margin: 12,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    symbol: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    price: {
        fontSize: 16,
        color: '#333',
    },
    percent: {
        fontSize: 14,
        fontWeight: 'bold',
    },
});