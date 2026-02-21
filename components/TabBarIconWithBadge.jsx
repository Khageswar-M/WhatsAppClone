import { View, Text } from 'react-native';
import TabIcon from './TabIcon';
import TabIconBadge from './TabIconBadge';

const TabBarIconWithBadge = ({Icon, focused, tab, badge}) => {
  return (
    <View>
      <TabIcon focused={focused}>
        <Icon
            fill={focused ? '#003e089d' : 'none'}
            color={focused ? '#003e08' : '#000000'}
        />
      </TabIcon>
      <TabIconBadge tab={tab} badge={badge}/>
    </View>
  )
}

export default TabBarIconWithBadge