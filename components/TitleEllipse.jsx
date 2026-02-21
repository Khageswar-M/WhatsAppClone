import { Text } from 'react-native';

const TitleEllipse = ({title}) => {
  return (
      <Text
        numberOfLines={1}
        ellipsizeMode='tail'
        style={{
          fontSize: 15,
          fontWeight:'400',
          color: '#000000',
          maxWidth: 72,
          textAlign: 'center'
        }}
      >
        {title}
      </Text>
  )
}

export default TitleEllipse;