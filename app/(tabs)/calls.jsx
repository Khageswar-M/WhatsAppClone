import { useFocusEffect } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import { EllipsisVertical } from 'lucide-react-native';
import { useCallback } from 'react';
import { Text, View } from 'react-native';

const calls = () => {

    // eslint-disable-next-line react-hooks/rules-of-hooks
  const navigation = useNavigation();

    // eslint-disable-next-line react-hooks/rules-of-hooks
  useFocusEffect(
      // eslint-disable-next-line react-hooks/rules-of-hooks
    useCallback(() => {
      navigation.getParent()?.setOptions({
        title: "Calls",
        headerRight: () => (
          <EllipsisVertical/>
        )
      })
    }, [])
  );

  return (
    <View>
      <Text>calls</Text>
    </View>
  )
}

export default calls