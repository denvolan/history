
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text, Pressable, FlatList } from "react-native";
import modules from "./content/modules.json";
import progress from "./content/progress.sample.json";

type Competency = "Sach"|"Methoden"|"Urteil"|"Handlung";
const Stack = createNativeStackNavigator();

function Home({ navigation }: any) {
  return (
    <View style={{ flex:1, padding:16 }}>
      <Text style={{ fontSize:22, fontWeight:"700" }}>Geschichte (Hauptschule NRW)</Text>
      <Text style={{ marginTop:4 }}>Wähle ein Modul:</Text>
      <FlatList
        data={modules}
        keyExtractor={(m)=>m.id}
        renderItem={({item})=> (
          <Pressable
            onPress={()=>navigation.navigate("Module", { id: item.id })}
            style={{ padding:12, marginVertical:8, backgroundColor:"#f0f2f5", borderRadius:10 }}>
            <Text style={{ fontSize:16, fontWeight:"600" }}>{item.title}</Text>
            <Text>Jahrgang: {item.gradeBand.replace("_","/")}</Text>
            <Text>XP: {progress[item.id]?.xp ?? 0}</Text>
          </Pressable>
        )}
      />
      <Pressable onPress={()=>navigation.navigate("Progress")} style={{ marginTop:12, padding:12, backgroundColor:"#0a7", borderRadius:10 }}>
        <Text style={{ color:"#fff", textAlign:"center" }}>Mein Fortschritt</Text>
      </Pressable>
    </View>
  );
}

function ModuleScreen({ route, navigation }: any) {
  const module = modules.find((m:any)=>m.id===route.params.id)!;
  return (
    <View style={{ flex:1, padding:16 }}>
      <Text style={{ fontSize:20, fontWeight:"700" }}>{module.title}</Text>
      {module.lessons.map((l:any)=> (
        <Pressable key={l.id}
          onPress={()=>navigation.navigate(l.type==="quiz"?"Quiz":"Lesson", { moduleId: module.id, lessonId:l.id })}
          style={{ padding:12, marginVertical:8, backgroundColor:"#eef", borderRadius:10 }}>
          <Text>{l.title}</Text>
          <Text style={{ color:"#666" }}>Typ: {l.type}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function LessonScreen({ route }: any) {
  return (
    <View style={{ flex:1, padding:16 }}>
      <Text style={{ fontSize:18, fontWeight:"700" }}>Lektion</Text>
      <Text style={{ marginTop:8 }}>
        Satellitenbild des Nil-Deltas: Welche natürlichen Faktoren begünstigen Landwirtschaft?
      </Text>
    </View>
  );
}

function QuizScreen({ navigation }: any) {
  const question = {
    text: "Welche natürliche Gegebenheit war zentral für die Versorgung Altägyptens?",
    options: ["Sahara-Winde", "Nilschwemme", "Mittelmeerströme", "Atlasgebirge"],
    correct: 1,
    comp: "Sach" as Competency
  };
  const [selected, setSelected] = React.useState<number | null>(null);
  return (
    <View style={{ flex:1, padding:16 }}>
      <Text style={{ fontSize:18, fontWeight:"700" }}>Quiz</Text>
      <Text style={{ marginVertical:12 }}>{question.text}</Text>
      {question.options.map((opt, i)=> (
        <Pressable key={i} onPress={()=>setSelected(i)}
          style={{ padding:12, marginVertical:6, borderRadius:8, backgroundColor: selected===i?"#cde":"#f7f7f7", borderWidth:1, borderColor:"#ddd" }}>
          <Text>{opt}</Text>
        </Pressable>
      ))}
      <Pressable onPress={()=>{
        const correct = selected===question.correct;
        alert(correct?"Richtig! +10 XP":"Leider falsch – versuch's nochmal.");
        navigation.goBack();
      }} style={{ marginTop:12, padding:12, backgroundColor:"#08c", borderRadius:10 }}>
        <Text style={{ color:"#fff", textAlign:"center" }}>Antwort prüfen</Text>
      </Pressable>
    </View>
  );
}

function ProgressScreen() {
  const comp = progress["m_gl_5_egypt"]?.comp ?? { Sach:"D", Methoden:"D", Urteil:"D", Handlung:"D" };
  return (
    <View style={{ flex:1, padding:16 }}>
      <Text style={{ fontSize:20, fontWeight:"700" }}>Mein Fortschritt</Text>
      {Object.entries(comp).map(([k,v]: any)=> (
        <View key={k} style={{ padding:12, marginVertical:6, backgroundColor:"#f4f4f4", borderRadius:10 }}>
          <Text>{k}: Level {v}</Text>
        </View>
      ))}
      <Text style={{ marginTop:8, color:"#666" }}>
        Kompetenzraster basiert auf NRW-KLP Gesellschaftslehre (Hauptschule).
      </Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} options={{ title:"Geschichte NRW" }} />
        <Stack.Screen name="Module" component={ModuleScreen} options={{ title:"Modul" }} />
        <Stack.Screen name="Lesson" component={LessonScreen} options={{ title:"Lektion" }} />
        <Stack.Screen name="Quiz" component={QuizScreen} options={{ title:"Quiz" }} />
        <Stack.Screen name="Progress" component={ProgressScreen} options={{ title:"Fortschritt" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
