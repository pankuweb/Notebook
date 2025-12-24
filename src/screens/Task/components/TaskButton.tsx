import React, { FC, useMemo } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

interface TaskButtonProps {
  onPress: () => void;
}

const TaskButton: FC<TaskButtonProps> = ({ onPress }) => {
  const { width, height } = useWindowDimensions();

  const fabStyle = useMemo(() => {
    const size = width * 0.15;

    return {
      width: size,
      height: size,
      borderRadius: size / 2,
      bottom: height * 0.04,
      left: width * 0.05,
    };
  }, [width, height]);

  return (
    <TouchableOpacity
      style={[styles.button, fabStyle]}
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel="Add new task"
    >
      <Icon name="add" size={28} color="#fff" />
    </TouchableOpacity>
  );
};

export default TaskButton;

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    backgroundColor: "#005ba1",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});