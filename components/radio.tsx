    import { View, Text, TouchableOpacity } from 'react-native';
    import styles from './styles';

    type RadioButtonProps = {
      label: string;
      value: string | number;
      selectedValue: string | number;
      onSelect: (value: string | number) => void;
    };

    export const RadioButton: React.FC<RadioButtonProps> = ({ label, value, selectedValue, onSelect }) => (
      <TouchableOpacity onPress={() => onSelect(value)} style={styles.radioOption}>
        <View style={styles.radioCircle}>
          {selectedValue === value && <View style={styles.selectedRadioInner} />}
        </View>
        <Text style={styles.radioLabel}>{label}</Text>
      </TouchableOpacity>
    );