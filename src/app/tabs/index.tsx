import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import Entypo from '@expo/vector-icons/Entypo';
import { useNavigation } from "expo-router";
import { DrawerNavigationProp } from "expo-router/drawer";

const AnimateScreen = () => {
    const navigation = useNavigation<DrawerNavigationProp<any>>();

    return (
        <SafeAreaView>
            <View style={[styles.header]}>
                <TouchableOpacity onPress={ () => navigation.openDrawer() }>
                    <Entypo name="menu" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerText}>Telegram</Text>
            </View>
            <ScrollView>

            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    header:{
        height: 60,
        flexDirection: 'row',
        alignItems:'center',
        paddingHorizontal: 16,
        backgroundColor: '#5B86B1',
        gap: 20,
    },
    headerText: {
        textAlign: 'center',
        marginVertical: 10,
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff'
    },
})

export default AnimateScreen;