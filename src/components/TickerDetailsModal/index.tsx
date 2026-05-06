import React from 'react';
import { Modal, View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useStore from '../../store/useStore';

const TickerDetailsModal = () => {
    const symbol = useStore(state => state.selectedSymbol);
    const close = useStore(state => state.setSelectedSymbol);
    const ticker = useStore(state => symbol ? state.tickers[symbol] : null);

    return (
        <Modal
            visible={!!symbol}
            transparent
            animationType="fade"
            onRequestClose={() => close(null)}
        >
            <Pressable style={styles.overlay} onPress={() => close(null)}>
                <Pressable style={styles.card} onPress={(e) => e.stopPropagation()}>
                    {ticker ? (
                        <View style={styles.content}>
                            <Text style={styles.symbol}>{ticker.symbol}</Text>
                            <Text style={styles.price}>${ticker.price}</Text>

                            <View style={[styles.badge, { backgroundColor: ticker.isPositive ? '#2ebd85' : '#f6465d' }]}>
                                <Text style={styles.badgeText}>{ticker.percentChange}%</Text>
                            </View>

                            <Pressable style={styles.btn} onPress={() => close(null)}>
                                <Text style={styles.btnText}>Dismiss</Text>
                            </Pressable>
                        </View>
                    ) : (
                        <ActivityIndicator size="large" />
                    )}
                </Pressable>

            </Pressable>
        </Modal>
    );
};

export default TickerDetailsModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center', // Center vertically
        alignItems: 'center',     // Center horizontally
    },
    card: {
        width: '85%',
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
    },
    content: { alignItems: 'center', width: '100%' },
    symbol: { fontSize: 22, fontWeight: 'bold', color: '#333' },
    price: { fontSize: 36, fontWeight: '300', marginVertical: 12 },
    badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4, marginBottom: 20 },
    badgeText: { color: 'white', fontWeight: 'bold' },
    btn: {
        marginTop: 10,
        padding: 12,
        width: '100%',
        backgroundColor: '#f5f5f5',
        borderRadius: 8
    },
    btnText: { textAlign: 'center', color: '#007AFF', fontWeight: '600' }
});