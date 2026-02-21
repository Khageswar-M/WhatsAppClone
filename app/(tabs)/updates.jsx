import { View, Text } from 'react-native';
import { useNavigation } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { EllipsisVertical } from 'lucide-react-native';

const updates = () => {

  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      navigation.getParent()?.setOptions({
        title: "Updates",
        headerRight: () => (
          <EllipsisVertical/>
        )
      })
    }, [])
  );

  return (
    <View>
      <Text>updates</Text>
    </View>
  )
}

export default updates