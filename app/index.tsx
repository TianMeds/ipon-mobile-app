import "@/global.css"
import { Text, View } from "react-native";
import {Link} from "expo-router";

export default function App() {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="text-xl font-bold text-sucess">
                Welcome to Nativewind!
            </Text>
            <Link href="/pages/onboarding" className="mt-4 rounded bg-background text-white p-4">Onboardingg</Link>
        </View>
    );
}