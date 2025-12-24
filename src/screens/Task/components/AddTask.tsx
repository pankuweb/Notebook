import React, {
  FC,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

interface TaskItem {
  title: string;
}

type Task = string | TaskItem;

interface AddTaskProps {
  visible: boolean;
  onClose: () => void;
  onAddTask: (title: string) => void;
  tasks?: Task[];
}

const ERROR_MESSAGE = {
  DUPLICATE: "Task already exists",
};

const AddTask: FC<AddTaskProps> = ({
  visible,
  onClose,
  onAddTask,
  tasks = [],
}) => {
  const { width } = useWindowDimensions();

  const [task, setTask] = useState("");
  const [error, setError] = useState("");

  const trimmedTask = useMemo(() => task.trim(), [task]);

  const isDisabled = useMemo(
    () => trimmedTask.length === 0,
    [trimmedTask]
  );

  useEffect(() => {
    if (!visible) {
      setTask("");
      setError("");
    }
  }, [visible]);

  useEffect(() => {
    if (!error) return;

    const timer = setTimeout(() => {
      setError("");
    }, 2000);

    return () => clearTimeout(timer);
  }, [error]);

  const isDuplicateTask = useCallback(
    (title: string) =>
      tasks.some((item) => {
        const taskTitle =
          typeof item === "string" ? item : item.title;
        return taskTitle?.toLowerCase() === title.toLowerCase();
      }),
    [tasks]
  );

  const handleAddTask = useCallback(() => {
    if (isDisabled) return;

    if (isDuplicateTask(trimmedTask)) {
      setError(ERROR_MESSAGE.DUPLICATE);
      return;
    }

    onAddTask(trimmedTask);
    onClose();
  }, [isDisabled, isDuplicateTask, trimmedTask, onAddTask, onClose]);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.modalContainer}>
          <Text style={styles.title}>Add Task</Text>

          <TextInput
            placeholder="Enter task..."
            placeholderTextColor="#000"
            value={task}
            onChangeText={(text) => {
              setTask(text);
              if (error) setError("");
            }}
            style={[
              styles.input,
              { fontSize: width * 0.04 },
            ]}
            multiline
            scrollEnabled
            textAlignVertical="top"
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleAddTask}
          />

          {!!error && (
            <Text style={styles.error}>{error}</Text>
          )}

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                styles.addButton,
                isDisabled && styles.disabledButton,
              ]}
              onPress={handleAddTask}
              disabled={isDisabled}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Add</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default AddTask;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    minHeight: 48,
    maxHeight: 140,
  },
  error: {
    color: "red",
    marginBottom: 12,
    fontSize: 14,
    textAlign: "center",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
    alignItems: "center",
  },
  addButton: {
    backgroundColor: "#005ba1",
  },
  cancelButton: {
    backgroundColor: "#e0e0e0",
    marginRight: 10,
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  cancelText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
  },
});