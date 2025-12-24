import React, { FC, useCallback, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import Icon from "react-native-vector-icons/Ionicons";
import { ITodo } from "../../../redux/slices/todoSlice";
import ConfirmModal from "../../../components/ConfirmModal";

interface Props {
  item: ITodo;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

const ACTION_BUTTON_SIZE = 36;
const ROW_MIN_HEIGHT = 64;
const INPUT_MAX_HEIGHT = 64;

const TaskItem: FC<Props> = ({
  item,
  onDelete,
  onToggle,
  onEdit,
}) => {
  const { width } = useWindowDimensions();
  const swipeRef = useRef<Swipeable>(null);

  const [showConfirm, setShowConfirm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.title);

  const handleSwipeOpen = useCallback(() => {
    if (!item.completed) {
      onToggle(item.id);
    }
    swipeRef.current?.close();
  }, [item.completed, item.id, onToggle]);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(item.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditText(item.title);
  };

  return (
    <>
      <Swipeable
        ref={swipeRef}
        renderLeftActions={() => <View style={styles.swipeSpacer} />}
        onSwipeableOpen={handleSwipeOpen}
        overshootLeft={false}
      >
        <View style={styles.container}>
          <View style={styles.content}>
            {isEditing ? (
              <TextInput
                value={editText}
                onChangeText={setEditText}
                style={[
                  styles.input,
                  { fontSize: width * 0.04 },
                ]}
                multiline
                scrollEnabled
                textAlignVertical="top"
              />
            ) : (
              <Text
                style={[
                  styles.title,
                  item.completed && styles.completed,
                  { fontSize: width * 0.04 },
                ]}
                numberOfLines={2}
              >
                {item.title}
              </Text>
            )}
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[
                styles.actionButton,
                isEditing ? styles.save : styles.edit,
              ]}
              onPress={
                isEditing ? handleSave : () => setIsEditing(true)
              }
            >
              <Icon
                name={isEditing ? "checkmark" : "pencil"}
                size={18}
                color="#fff"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionButton,
                isEditing ? styles.cancel : styles.delete,
              ]}
              onPress={
                isEditing ? handleCancel : () => setShowConfirm(true)
              }
            >
              <Icon
                name={isEditing ? "close" : "trash"}
                size={18}
                color="#fff"
              />
            </TouchableOpacity>
          </View>
        </View>
      </Swipeable>

      <ConfirmModal
        visible={showConfirm}
        title="Delete Task"
        message="Are you sure you want to delete this task?"
        onCancel={() => setShowConfirm(false)}
        onConfirm={() => onDelete(item.id)}
      />
    </>
  );
};

export default TaskItem;

const styles = StyleSheet.create({
  swipeSpacer: {
    width: 60,
  },
  container: {
    minHeight: ROW_MIN_HEIGHT,
    flexDirection: "row",
    paddingHorizontal: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    backgroundColor: "#fff",
    borderRadius: 8,
    alignItems: "center",
    borderColor: "#005ba1",
    borderWidth: 1,
    elevation: 2,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    marginRight: 10,
  },
  title: {
    color: "#000",
  },
  completed: {
    textDecorationLine: "line-through",
    opacity: 0.6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#434343ff",
    borderRadius: 6,
    padding: 8,
    minHeight: 40,
    maxHeight: INPUT_MAX_HEIGHT,
    textAlignVertical: "top",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionButton: {
    width: ACTION_BUTTON_SIZE,
    height: ACTION_BUTTON_SIZE,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 6,
  },
  edit: {
    backgroundColor: "#005ba1",
  },
  save: {
    backgroundColor: "#0a8f08",
  },
  cancel: {
    backgroundColor: "#999",
  },
  delete: {
    backgroundColor: "#ff3b30",
  },
});