import React from "react";
import { View, Text, StyleSheet } from "react-native";

const ConnectionBar = ({ isConnected }: { isConnected: boolean }) => {
    return (
        <View style={[styles.container, { backgroundColor: isConnected ? 'green' : 'red' }]}>
            <Text style={styles.text}>{isConnected ? 'Connected' : 'Disconnected'}</Text>
        </View>
    );
}   

export default ConnectionBar;

const styles = StyleSheet.create({
    container: {
        padding: 10,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1,
    },
    text: {
        color: 'white',
        fontWeight: 'bold',
    },
});