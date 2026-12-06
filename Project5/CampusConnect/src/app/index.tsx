import React, { useState } from 'react';
import {
  View, Text, ScrollView, TextInput,
  Pressable, StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const NAVY = '#0B2345';
const GOLD = '#E5AD18';

export default function CampusConnect() {
  const [page, setPage] = useState('Dashboard');
  const [loggedIn, setLoggedIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [newTask, setNewTask] = useState('');
  const [credits, setCredits] = useState('94');
  const [required, setRequired] = useState('120');
  const [previousGPA, setPreviousGPA] = useState('3.67');
  const [previousCredits, setPreviousCredits] = useState('94');
  const [result, setResult] = useState('');
  const [grades, setGrades] = useState(['A','A','B','A','B']);
  const [tasks, setTasks] = useState([
    {id: 1, title: 'Project 2 – Prototyping', course: 'CSCI 4221', done: false},
    {id: 2, title: 'Lab 4 – Network Analysis', course: 'CSCI 4340', done: false},
    {id: 3, title: 'Test Two – Linear Programming', course: 'MATH 3423', done: false},
    {id: 4, title: 'Homework 5 – Microservices', course: 'CSCI 4321', done: false},
  ]);

  const courses = [
    ['CSCI 4221', 'Software Engineering', 'Monday / Wednesday', '10:00 AM'],
    ['CSCI 4340', 'Computer Networks', 'Tuesday / Thursday', '11:00 AM'],
    ['MATH 3423', 'Operations Research', 'Monday / Wednesday', '1:00 PM'],
    ['CSCI 4321', 'Computer Science', 'Tuesday / Thursday', '2:00 PM'],
    ['CSCI', 'Operating Systems', 'Friday', '10:00 AM'],
  ];

  const completed = Math.max(0, Number(credits) || 0);
  const target = Math.max(1, Number(required) || 120);
  const progress = Math.min(100, Math.round(completed / target * 100));
  const pending = tasks.filter(t => !t.done).length;

  function button(label: string, action: () => void) {
    return (
      <Pressable accessibilityRole="button" style={s.button} onPress={action}>
        <Text style={s.buttonText}>{label}</Text>
      </Pressable>
    );
  }

  function field(label: string, value: string, change: (v: string) => void, numeric = false) {
    return (
      <View style={{marginBottom: 12}}>
        <Text style={s.label}>{label}</Text>
        <TextInput
          style={s.input}
          value={value}
          onChangeText={change}
          keyboardType={numeric ? 'decimal-pad' : 'default'}
        />
      </View>
    );
  }

  function calculate() {
    const points: Record<string, number> = {A:4,B:3,C:2,D:1,F:0};
    const oldGPA = Number(previousGPA);
    const oldCredits = Number(previousCredits);
    if (!previousGPA.trim() || !previousCredits.trim() ||
        !Number.isFinite(oldGPA) || oldGPA < 0 || oldGPA > 4 ||
        !Number.isFinite(oldCredits) || oldCredits < 0) {
      setResult('Enter a valid GPA and completed credit total.');
      return;
    }
    const semester = grades.reduce((sum,g) => sum + points[g]*3,0);
    const cumulative = (oldGPA*oldCredits+semester)/(oldCredits+15);
    setResult('Semester GPA: '+(semester/15).toFixed(2)+
      '\nProjected cumulative GPA: '+cumulative.toFixed(2));
  }

  function stat(label: string, value: string, destination: string) {
    return (
      <Pressable accessibilityRole="button" style={s.stat} onPress={() => setPage(destination)}>
        <Text style={s.label}>{label}</Text>
        <Text style={s.statValue}>{value}</Text>
        <Text style={s.link}>View details →</Text>
      </Pressable>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.brand}>Campus<Text style={{color:GOLD}}>Connect</Text></Text>
        <Text style={s.white}>Student Portal</Text>
      </View>

      {!loggedIn ? (
        <ScrollView contentContainerStyle={s.content}>
          <View style={s.card}>
            <Text style={s.heading}>Welcome to CampusConnect</Text>
            <Text style={s.body}>Local demonstration login</Text>
            {field('Email',email,setEmail)}
            <Text style={s.label}>Password</Text>
            <TextInput style={s.input} secureTextEntry value={password}
              onChangeText={setPassword} placeholder="Demo password"/>
            {button('Sign In',() => {
              if (!email.includes('@') || password.length < 4) {
                setMessage('Enter an email and at least four password characters.');
              } else {
                setLoggedIn(true);
                setPage('Dashboard');
                setMessage('');
                setPassword('');
              }
            })}
            <Text style={s.body}>{message}</Text>
          </View>
        </ScrollView>
      ) : (
        <>
          <ScrollView contentContainerStyle={s.content}>
            <Text style={s.heading}>{page}</Text>
            <Text style={s.muted}>Fall 2026 • Demonstration data</Text>

            {page === 'Dashboard' && (
              <>
                <View style={s.hero}>
                  <Text style={s.heroTitle}>Welcome Back,</Text>
                  <Text style={[s.heroTitle,{color:GOLD}]}>Jordan!</Text>
                  <Text style={s.white}>Your academic overview for Fall 2026.</Text>
                </View>
                <View style={s.stats}>
                  {stat('Current GPA','3.67','GPA Calculator')}
                  {stat('Enrolled Credits','15','Schedule')}
                  {stat('Upcoming Assignments',String(pending),'Assignments')}
                  {stat('Graduation Progress',progress+'%','Graduation')}
                </View>
                <View style={s.card}>
                  <Text style={s.section}>Upcoming Assignments</Text>
                  {tasks.filter(t=>!t.done).slice(0,4).map(t=>(
                    <View key={t.id} style={s.item}>
                      <Text style={s.label}>{t.title}</Text>
                      <Text style={s.muted}>{t.course}</Text>
                    </View>
                  ))}
                  {button('View All Assignments',()=>setPage('Assignments'))}
                </View>
                <View style={s.card}>
                  <Text style={s.section}>Quick Actions</Text>
                  {button('View Course Schedule',()=>setPage('Schedule'))}
                  {button('Calculate GPA',()=>setPage('GPA Calculator'))}
                  {button('Track Graduation',()=>setPage('Graduation'))}
                </View>
              </>
            )}

            {page === 'Assignments' && (
              <View style={s.card}>
                <Text style={s.section}>Manage Assignments</Text>
                {field('New assignment',newTask,setNewTask)}
                {button('Add Assignment',()=>{
                  if(newTask.trim()){
                    setTasks(old=>[...old,{id:Date.now(),title:newTask.trim(),course:'Personal',done:false}]);
                    setNewTask('');
                  }
                })}
                {tasks.map(t=>(
                  <View key={t.id} style={s.item}>
                    <Text style={[s.label,t.done && {textDecorationLine:'line-through'}]}>{t.title}</Text>
                    <Text style={s.muted}>{t.course} • {t.done?'Completed':'Pending'}</Text>
                    {button(t.done?'Mark Pending':'Mark Complete',()=>{
                      setTasks(old=>old.map(x=>x.id===t.id?{...x,done:!x.done}:x));
                    })}
                  </View>
                ))}
              </View>
            )}

            {page === 'Schedule' && (
              <View style={s.card}>
                <Text style={s.section}>Course Schedule</Text>
                {courses.map((c,i)=>(
                  <View key={i} style={s.item}>
                    <Text style={s.label}>{c[0]} – {c[1]}</Text>
                    <Text style={s.body}>{c[2]}</Text>
                    <Text style={s.muted}>{c[3]} • 3 credits</Text>
                  </View>
                ))}
              </View>
            )}

            {page === 'GPA Calculator' && (
              <View style={s.card}>
                <Text style={s.section}>Projected GPA Calculator</Text>
                {field('Current cumulative GPA',previousGPA,setPreviousGPA,true)}
                {field('Previously completed credits',previousCredits,setPreviousCredits,true)}
                {courses.map((c,i)=>(
                  <View key={i} style={s.item}>
                    <Text style={s.label}>{c[1]} • 3 credits</Text>
                    <View style={s.gradeRow}>
                      {['A','B','C','D','F'].map(g=>(
                        <Pressable key={g}
                          style={[s.grade,grades[i]===g && {backgroundColor:GOLD}]}
                          onPress={()=>{setGrades(old=>old.map((x,j)=>i===j?g:x));setResult('');}}>
                          <Text style={s.label}>{g}</Text>
                        </Pressable>
                      ))}
                    </View>
                  </View>
                ))}
                {button('Calculate GPA',calculate)}
                <Text style={s.result}>{result}</Text>
              </View>
            )}

            {page === 'Graduation' && (
              <View style={s.card}>
                <Text style={s.section}>Graduation Progress</Text>
                {field('Completed credits',credits,setCredits,true)}
                {field('Required credits',required,setRequired,true)}
                <Text style={s.statValue}>{progress}%</Text>
                <View style={s.track}>
                  <View style={[s.fill,{width:`${progress}%`}]}/>
                </View>
                <Text style={s.body}>Completed: {completed} credits</Text>
                <Text style={s.body}>Required: {target} credits</Text>
                <Text style={s.result}>Remaining: {Math.max(0,target-completed)} credits</Text>
              </View>
            )}

            {page === 'Account' && (
              <View style={s.card}>
                <Text style={s.section}>Student Account</Text>
                <Text style={s.body}>Jordan Rashawn Flowers</Text>
                <Text style={s.body}>CampusConnect • Group 7</Text>
                <Text style={s.muted}>Local demonstration account</Text>
                {button('Logout',()=>setLoggedIn(false))}
              </View>
            )}

            {page !== 'Dashboard' && button('Back to Dashboard',()=>setPage('Dashboard'))}
            <Text style={s.footer}>CampusConnect • CSCI 4221 • Group 7</Text>
          </ScrollView>

          <View style={s.nav}>
            {[
              ['Home','Dashboard'],
              ['Tasks','Assignments'],
              ['Schedule','Schedule'],
              ['GPA','GPA Calculator'],
              ['Degree','Graduation'],
              ['Account','Account']
            ].map(([label,destination])=>(
              <Pressable key={label} accessibilityRole="button"
                style={[s.navItem,page===destination && {backgroundColor:GOLD}]}
                onPress={()=>setPage(destination)}>
                <Text style={[s.navText,page===destination && {color:NAVY}]}>{label}</Text>
              </Pressable>
            ))}
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#F1F4F8'},
  header:{backgroundColor:NAVY,padding:20},
  brand:{fontSize:27,fontWeight:'900',color:'white'},
  white:{color:'white',fontSize:14},
  content:{padding:16,width:'100%',maxWidth:950,alignSelf:'center'},
  heading:{fontSize:26,fontWeight:'800',color:NAVY,marginBottom:5},
  muted:{color:'#64748B',fontSize:13,marginBottom:5},
  hero:{backgroundColor:NAVY,borderRadius:15,padding:24,marginVertical:16,borderLeftWidth:6,borderLeftColor:GOLD},
  heroTitle:{fontSize:32,fontWeight:'900',color:'white'},
  stats:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'},
  stat:{width:'48%',backgroundColor:'white',padding:15,borderRadius:12,marginBottom:14,borderBottomWidth:4,borderBottomColor:GOLD,elevation:2},
  statValue:{fontSize:30,fontWeight:'900',color:NAVY,marginVertical:8},
  label:{fontSize:14,fontWeight:'700',color:NAVY,marginBottom:5},
  link:{fontSize:12,color:'#526580'},
  card:{backgroundColor:'white',padding:16,borderRadius:12,marginVertical:8,borderWidth:1,borderColor:'#E1E6ED'},
  section:{fontSize:20,fontWeight:'800',color:NAVY,marginBottom:12},
  item:{paddingVertical:12,borderBottomWidth:1,borderBottomColor:'#E5E7EB'},
  body:{fontSize:15,color:NAVY,marginVertical:6},
  button:{backgroundColor:GOLD,borderRadius:8,padding:13,marginVertical:6,alignItems:'center'},
  buttonText:{color:NAVY,fontWeight:'800',fontSize:14},
  input:{borderWidth:1,borderColor:'#CBD5E1',borderRadius:8,padding:12,backgroundColor:'#F8FAFC',fontSize:16,color:NAVY},
  gradeRow:{flexDirection:'row',gap:8,marginTop:6},
  grade:{padding:12,borderRadius:8,backgroundColor:'#E8EDF4',flex:1,alignItems:'center'},
  result:{fontSize:18,fontWeight:'800',color:NAVY,marginVertical:12},
  track:{height:16,backgroundColor:'#E2E8F0',borderRadius:10,overflow:'hidden',marginVertical:12},
  fill:{height:16,backgroundColor:GOLD},
  nav:{backgroundColor:NAVY,flexDirection:'row',padding:6},
  navItem:{flex:1,paddingVertical:14,borderRadius:7,alignItems:'center'},
  navText:{color:'white',fontSize:10,fontWeight:'700'},
  footer:{textAlign:'center',fontSize:12,color:'#64748B',marginVertical:20},
});
