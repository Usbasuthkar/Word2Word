import { Allan_400Regular, useFonts } from '@expo-google-fonts/allan';
import { Audio } from "expo-av";
import * as Speech from 'expo-speech';
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';

export default function HomeScreen(){
  const [openPrimaryLang, setOpenPrimaryLang] = useState(false);
  const [openToConvertLang, setOpenToConvertLang] = useState(false);
  const [primaryLang, setPrimaryLang] = useState(null);
  const [isSpeaking,setIsSpeaking] = useState(false);
  const [toConvertLang, setToConvertLang] = useState(null);
  const [recognizing, setRecognizing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [items, setItems] = useState([
    { label: 'English', value: 'english' },
    { label: 'German', value: 'german' },
  ]);
  let [fontsLoaded] = useFonts({
    Allan_400Regular,
  });


  useEffect(() => {
    const setup = async () => {
      await Audio.requestPermissionsAsync();

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        staysActiveInBackground: false,
      });
    };

    setup();
  }, []);

  const speak = () => {
    Speech.speak(transcript);
  };

  useEffect(()=>{
    if(!isSpeaking){
      console.log(transcript)
      speak();
    }
  },[isSpeaking])

  useSpeechRecognitionEvent("speechstart", () => {
    //console.log("🟢 speaking started");
    setIsSpeaking(true);
  });

  useSpeechRecognitionEvent("speechend", () => {
    //console.log("🔴 speaking ended");
    setTimeout(()=>setIsSpeaking(false),1000);
  });
  useSpeechRecognitionEvent("start", () => setRecognizing(true));
  useSpeechRecognitionEvent("end", () => setRecognizing(false));
  useSpeechRecognitionEvent("result", (event) => {
    setTranscript(event.results[0]?.transcript);
  });
  useSpeechRecognitionEvent("error", (event) => {
    console.log("error code:", event.error, "error message:", event.message);
  });

  if (!fontsLoaded) {
    return null;
  }

   const record = async () => {
     const result = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
    if (!result.granted) {
      console.warn("Permissions not granted", result);
      return;
    }
    // Start speech recognition
    ExpoSpeechRecognitionModule.start({
      lang: "en-US",
      interimResults: true,
      continuous: true,
      addsPunctuation:true
    });
  };

  const stopRecording = async () => {
    ExpoSpeechRecognitionModule.stop()
  };


  return (
  <View style={styles.page}>
    <Text style={styles.text}>Word 2 Word</Text>
    <View style={styles.dropDownContainer}>
      <DropDownPicker
      open={openPrimaryLang}
      value={primaryLang}
      items={items}
      setOpen={setOpenPrimaryLang}
      setValue={setPrimaryLang}
      setItems={setItems}
      placeholder="Select primary language"
      style={styles.dropdown}
    /> 
    <DropDownPicker
      open={openToConvertLang}
      value={toConvertLang}
      items={items}
      setOpen={setOpenToConvertLang}
      setValue={setToConvertLang}
      setItems={setItems}
      placeholder="Select langauge to convert"
      style={styles.dropdown}
    /> 
    <TouchableOpacity
    style={styles.button}
    onPress={()=>{record()}}><Text style={styles.buttonText}>Start Live Translation</Text></TouchableOpacity>
   
    <TouchableOpacity
    style={styles.button}
    onPress={()=>{stopRecording()}}><Text style={styles.buttonText}>Stop Live Translation</Text></TouchableOpacity>
     </View>
    </View>
  )
}

const styles = StyleSheet.create({
  page:{
    display:'flex',
    backgroundColor:'white',
    justifyContent:'center',
    gap:90,
    height:'100%'
  },
  text:{
    textAlign:'center',
    fontSize:60,
    fontFamily:'Allan_400Regular'
  },
  dropdown:{
    zIndex:1,
    boxShadow:'black',
    elevation:40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 1,
  },
  dropDownContainer:{
    display:'flex',
    paddingLeft:40,
    gap:30,
    paddingRight:40
  },
  button:{
    display:'flex',
    marginTop:10,
    alignItems:'center',
    borderWidth:10,
    borderColor:'#AFDCEC',
    backgroundColor:'#AFDCEC',
    borderRadius:30,
  },
  buttonText:{
    color:'black',
    fontWeight:'700',
    paddingTop:10,
    paddingBottom:10,
  }
})
