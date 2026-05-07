import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// الاستيرادات
import OnboardingScreen from './Onboarding';
import LoginScreen from './login';
import RegisterScreen from './signup';
import Home from './Home';
import FavoriteScreen from './favorite';
import SettingsScreen from './Settings';
import ProfileSetup from './ProfileSetup';
import TimeSelector from './TimeSelector';
import IngredientSelectorScreen from './IngredientSelectorScreen';
import SuggestionsScreen from './SuggestionsScreen';
import RecipeDetailScreen from './RecipeDetailScreen'; 
import HomeRecipeDetails from './HomeRecipeDetails';   

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={Home} />
      <Stack.Screen name="HomeDetail" component={HomeRecipeDetails} />
      <Stack.Screen name="TimeSelector" component={TimeSelector} />
      <Stack.Screen name="SuggestionsScreen" component={SuggestionsScreen} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetup} />
    </Stack.Navigator>
  );
}

function RecipeStack() {
  return (
    <Stack.Navigator
      initialRouteName="IngredientSelector"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="IngredientSelector" component={IngredientSelectorScreen} />
      <Stack.Screen name="SuggestionsScreen" component={SuggestionsScreen} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="HomeDetail" component={HomeRecipeDetails} />
    </Stack.Navigator>
  );
}

function FavoriteStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Favorite" component={FavoriteScreen} />
      <Stack.Screen name="HomeDetail" component={HomeRecipeDetails} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetup} />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#E53935',
        tabBarInactiveTintColor: '#A0A0A0',
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'HomeTab')      iconName = 'home';
          else if (route.name === 'FavoriteTab') iconName = 'heart';
          else if (route.name === 'SearchTab')   iconName = 'search';
          else if (route.name === 'ProfileTab')  iconName = 'person';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />
      <Tab.Screen name="SearchTab" component={RecipeStack} options={{ title: 'Search' }} />
      <Tab.Screen name="FavoriteTab" component={FavoriteStack} options={{ title: 'Favorites' }} />
      <Tab.Screen name="ProfileTab" component={ProfileSetup} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Auth" component={AuthStack} />
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}