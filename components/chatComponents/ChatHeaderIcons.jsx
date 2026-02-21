import { Camera, EllipsisVertical, ScanQrCode } from 'lucide-react-native';
import { TouchableOpacity, View } from 'react-native';
const ChatHeaderIcons = () => {
    const Icons = [<ScanQrCode/>, <Camera/>]
    return (
        <View
            style={{ 
                display: 'flex', 
                flexDirection: 'row',
                alignItems: 'center',
            }}
        >
            <View
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    paddingHorizontal: 10,
                    gap: 10
                }}
            >

                {
                    Icons.map((icon, _) => (
                        <TouchableOpacity
                            activeOpacity={0.6}
                            style={{
                                paddingVertical: 4,
                                paddingHorizontal: 4,
                                borderRadius: 15,
                                
                            }}
                        >
                            {icon}
                        </TouchableOpacity>
                    ))
                }
            </View>
            <EllipsisVertical />
        </View>
    )
}

export default ChatHeaderIcons