import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import ProductsScreen from '../screens/ProductsScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import FinderScreen from '../screens/FinderScreen';
import QuoteScreen from '../screens/QuoteScreen';
import OfflineScreen from '../screens/OfflineScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { Colors, Typography } from '../theme';

const Tab = createBottomTabNavigator();
const HomeStack = createStackNavigator();
const ProductsStack = createStackNavigator();

function HomeStackNav() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
      <HomeStack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <HomeStack.Screen name="Settings" component={SettingsScreen} />
      <HomeStack.Screen name="Offline" component={OfflineScreen} />
    </HomeStack.Navigator>
  );
}

function ProductsStackNav() {
  return (
    <ProductsStack.Navigator screenOptions={{ headerShown: false }}>
      <ProductsStack.Screen name="ProductsList" component={ProductsScreen} />
      <ProductsStack.Screen name="ProductDetail" component={ProductDetailScreen} />
    </ProductsStack.Navigator>
  );
}

const TAB_ICONS: Record<string, string> = {
  Home: '🏠', Products: '🌿', Finder: '🔬', Quote: '📋', Settings: '⚙️',
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: Colors.white,
            borderTopColor: Colors.border,
            borderTopWidth: 1,
            paddingBottom: 8, paddingTop: 6, height: 65,
          },
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: '#9ca3af',
          tabBarLabelStyle: { fontSize: Typography.xs, fontWeight: '600' },
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>
              {TAB_ICONS[route.name]}
            </Text>
          ),
        })}
      >
        <Tab.Screen name="Home" component={HomeStackNav} />
        <Tab.Screen
          name="Products"
          component={ProductsStackNav}
          listeners={({ navigation }) => ({
            tabPress: () => {
              navigation.navigate('Products', {
                screen: 'ProductsList',
                params: { categoryId: null },
              });
            },
          })}
        />
        <Tab.Screen name="Finder" component={FinderScreen} />
        <Tab.Screen name="Quote" component={QuoteScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}