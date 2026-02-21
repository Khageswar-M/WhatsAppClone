import { View, Text } from 'react-native';
import TabIconBadge from './TabIconBadge';

const TabIcon = ({ children, focused }) => {

    return (
        <View
            style={[
                {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    alignSelf: 'center',
                    borderRadius: 18
                },
                focused && {
                    backgroundColor: '#48ed4d41',
                    paddingVertical: 2,
                    paddingHorizontal: 17,

                }
            ]}
        >
            {children}
        </View>
    )
}

export default TabIcon