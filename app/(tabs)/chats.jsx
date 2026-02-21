import { useFocusEffect } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import { useCallback } from 'react';
import { Text, View } from 'react-native';
import ChatHeaderIcons from '../../components/chatComponents/ChatHeaderIcons';

const chats = () => {

  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      navigation.getParent()?.setOptions({
        title: "Whatsapp",
        headerRight: () => (
          <ChatHeaderIcons/>
        )
      })
    }, [])
  );

  return (
    <View>
      <Text>chats</Text>
    </View>
  )
}

export default chats