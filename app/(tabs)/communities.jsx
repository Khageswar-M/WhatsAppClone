import { View, Text } from 'react-native';
import { useNavigation } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { EllipsisVertical } from 'lucide-react-native';

const communities = () => {

  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      navigation.getParent()?.setOptions({
        title: "Communities",
        headerRight: () => (
          <EllipsisVertical/>
        )
      })
    }, [])
  );

  return (
    <View>
      <Text>communities</Text>
    </View>
  )
}

export default communities