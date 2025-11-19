import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import Feather from '@expo/vector-icons/Feather';

export default function ThemeCheckbox({
  label,
  status,
  onPress,
}: {
  label: string;
  status: 'checked' | 'unchecked';
  onPress: () => void;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
      <TouchableOpacity style={styles.checkbox} onPress={onPress}>
        {status === 'checked' && (
          <Feather name="check" size={12} color="black" />
        )}
      </TouchableOpacity>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  checkbox: {
    width: 15,
    height: 15,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#d1d5db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    marginLeft: 8,
    color: '#888',
    fontFamily: 'regular',
    fontSize: 12,
  },
});
