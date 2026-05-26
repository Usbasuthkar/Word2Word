import { useRouter } from "expo-router";
import { ArrowLeftIcon } from "lucide-react-native";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function ConversionHistory() {
    const router = useRouter();
  return (
    <View style={style.page}>
        <View style={style.container}>
            <TouchableOpacity onPress={()=>router.back()}>
                <ArrowLeftIcon size={32}/>
            </TouchableOpacity>
        </View>
    </View>
  );
}

const style = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "white",
  },
  container:{
    flex:1,
    marginTop:70,
    marginLeft:20
  }
});