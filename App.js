import 'react-native-gesture-handler';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import AuthorizationFormScreen from './src/screens/AuthorizationFormScreen';
import AuthorizationListScreen from './src/screens/AuthorizationListScreen';
import StudentFormScreen from './src/screens/StudentFormScreen';
import StudentListScreen from './src/screens/StudentListScreen';
import DeliveryScreen from './src/screens/DeliveryScreen';
import ReportScreen from './src/screens/ReportScreen';

/*
"@react-navigation/stack": "^6.3.29",
 npx expo install @react-navigation/stack

  npx expo install @react-navigation/native  
  npx expo install @react-navigation/native-stack
  npx expo install react-native-screens react-native-safe-area-context
  npx expo install react-native-gesture-handler
*/

const telas = createNativeStackNavigator();

export default function App() {
  return (
      <NavigationContainer>
        <telas.Navigator initialRouteName="HomeScreen">
          <telas.Screen name="HomeScreen" component={HomeScreen} options={{ title: 'Início' }} />
          <telas.Screen name="AuthorizationFormScreen" component={AuthorizationFormScreen} options={{ title: 'Formulário de Autorização' }} />
          <telas.Screen name="AuthorizationListScreen" component={AuthorizationListScreen} options={{ title: 'Lista de Autorizações' }} />
          <telas.Screen name="StudentFormScreen" component={StudentFormScreen} options={{ title: 'Formulário de Aluno' }} />
          <telas.Screen name="StudentListScreen" component={StudentListScreen} options={{ title: 'Lista de Alunos' }} />
          <telas.Screen name="DeliveryScreen" component={DeliveryScreen} options={{ title: 'Entrega' }} />
          <telas.Screen name="ReportScreen" component={ReportScreen} options={{ title: 'Relatórios' }} />
        </telas.Navigator>
      </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcc',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
