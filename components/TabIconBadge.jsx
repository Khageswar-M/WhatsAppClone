import { View, Text } from 'react-native'
import React from 'react'

const TabIconBadge = ({ tab, badge }) => {
    
    if(!badge) return null;
    const displayValue = badge > 9 ? "9+" : badge;
    return (

        <View
            style={{
                position: 'absolute',
                top: -8,
                right: -10,
                width: 18,
                height: 18,
                backgroundColor: '#0dc206',
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',

            }}
        >
            <Text
                style={{
                    fontSize: badge > 9 ? 8 : 11,
                    fontWeight: 900,
                    color: '#fff'
                }}
            >
               
                {tab === 'Updates' ? (<Text></Text>) : displayValue}
            </Text>
        </View>
    )
}

export default TabIconBadge