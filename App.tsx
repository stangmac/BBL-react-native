import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ProductDetail from "./screens/productdetail";
import ProductFav from "./screens/fav";
import ProductList from "./screens/productlist";
import { FavoritesProvider } from "./FavoritesContext";

export type RootStackParamList = {
  Products: undefined;
  ProductDetail: {
    product: any;
  };
  Favorites: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Products"
            component={ProductList}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ProductDetail"
            component={ProductDetail}
            options={{
              headerShown: true,
              title: "Back", 
            }}
          />
          <Stack.Screen
            name="Favorites"
            component={ProductFav}
            options={{
              headerShown: true,
              title: "", 
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}