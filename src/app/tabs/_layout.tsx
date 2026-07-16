import { Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from "expo-router/drawer";
import Feather from '@expo/vector-icons/Feather';
import { Image } from 'expo-image'

const DrawerContent = (props: DrawerContentComponentProps)=>{
    return(
        <View style={{ flex: 1 }}>
            <View
                style={{
                    backgroundColor: "#5B86B1",
                    paddingTop: 60,
                    paddingBottom: 20,
                    paddingHorizontal: 20,
                }}
            >
                <Image
                    style={{
                        width: 70,
                        height: 70,
                        borderRadius: 50
                    }}
                    source="https://ecrm.ie/wp-content/themes/cera/assets/images/avatars/user-avatar.png"
                    contentFit="cover"
                />

                <Text
                    style={{
                        color: "white",
                        fontSize: 20,
                        fontWeight: "bold",
                        marginTop: 10,
                    }}
                >
                    User
                </Text>

                <Text style={{ color: "#E8EEF7", fontSize: 16 }}>
                    +1 123 456 7890
                </Text>
            </View>
            <DrawerContentScrollView {...props} contentContainerStyle={{
                    flexGrow: 1, 
                    paddingTop: 10,
                }}>
                <DrawerItemList{...props}/>
            </DrawerContentScrollView>
            <View
                style={{
                    padding: 20,
                    borderTopWidth: 1,
                    borderColor: "#ddd",
                }}
            >
                <Text style={{ color: "#666", fontSize: 16, fontWeight: "600" }}>
                    Telegram
                </Text>
                <Text style={{ color: "#999", fontSize: 14, }}>Version 7.0.1</Text>
            </View>
        </View>
    )
}

const TabLayout = () => {
    return (
        <SafeAreaProvider>
            <GestureHandlerRootView style={{flex: 1}}>
                <Drawer
                    drawerContent={(props)=><DrawerContent {...props}/>}
                    screenOptions={{
                        swipeEnabled: true,
                        swipeEdgeWidth: 100,
                        headerShown: false,
                        drawerStyle:{
                            backgroundColor: '#fff',
                            width: 250,
                        },
                        drawerActiveTintColor: '#5b5b5b',
                        drawerActiveBackgroundColor: '#fff',
                    }}
                >
                    <Drawer.Screen
                        name="index"
                        options={{
                            drawerLabelStyle: {
                                margin: 0
                            },
                            drawerLabel:'Home',
                            drawerIcon: ({color, size}) => <Feather name="home" size={size} color={color} />
                        }}
                    />
                </Drawer>
            </GestureHandlerRootView>
        </SafeAreaProvider>
    )
}

export default TabLayout;