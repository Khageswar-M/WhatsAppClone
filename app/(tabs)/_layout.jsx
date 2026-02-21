import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { withLayoutContext } from 'expo-router';
import { MessageCircleDashed, MessageSquareText, Phone, UsersRound } from 'lucide-react-native';
import TabBarIconWithBadge from '../../components/TabBarIconWithBadge';
import TitleEllipse from '../../components/TitleEllipse';

const Tab = createMaterialTopTabNavigator();
const MaterialTab = withLayoutContext(Tab.Navigator);

const _layout = () => {


  return (
    <MaterialTab
      tabBarPosition='bottom'
      screenOptions={{
        tabBarIndicatorStyle: {
          height: 0,
          backgroundColor: 'transparent',
        },
        tabBarStyle: {
          paddingBottom: 5
        },
        
      }}
    >
      <MaterialTab.Screen
        name='chats'
        options={{
          title: "Chats",
          tabBarLabel: ({ color, focused }) => (
            <TitleEllipse
              title={"Chats"}
            />
          ),
          tabBarIcon: ({ focused }) => (
            <TabBarIconWithBadge
              Icon={MessageSquareText}
              focused={focused}
              tab={'Chats'}
              badge={8}
            />
          ),
        }}

      />
      <MaterialTab.Screen
        name='updates'
        options={{
          title: "Updates",
          tabBarLabel: ({ color, focused }) => (
            <TitleEllipse
              title={"Updates"}
            />
          ),
          tabBarIcon: ({ color, focused }) => (
            <TabBarIconWithBadge
              Icon={MessageCircleDashed}
              focused={focused}
              tab={'Updates'}
              badge={10}
            />
          )
        }}
      />
      <MaterialTab.Screen
        name='communities'
        options={{
          title: "Communities",
          tabBarLabel: ({ color, focused }) => (
            <TitleEllipse
              title={"Communities"}
            />
          ),
          tabBarIcon: ({ color, focused }) => (
            <TabBarIconWithBadge
              Icon={UsersRound}
              focused={focused}
              tab={'Communities'}
              badge={10}
            />
          )
        }}
      />
      <MaterialTab.Screen
        name='calls'
        options={{
          title: "Calls",
          tabBarLabel: ({ color, focused }) => (
            <TitleEllipse
              title={"Calls"}
            />
          ),
          tabBarIcon: ({ color, focused }) => (
            <TabBarIconWithBadge
              Icon={Phone}
              focused={focused}
              tab={'Calls'}
              badge={99}
            />
          )
        }}
      />

    </MaterialTab>
  )
}

export default _layout