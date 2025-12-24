import React, { FC, useCallback, useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import TaskButton from "./components/TaskButton";
import AddTask from "./components/AddTask";
import TaskItem from "./components/TaskItem";
import SearchBox from "../../components/SearchBox";

import {
  addTask,
  deleteTask,
  editTask,
  toggleTask,
} from "../../redux/slices/todoSlice";
import { RootState } from "../../redux/store";

const TaskList: FC = () => {
  const dispatch = useDispatch();

  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const tasks = useSelector(
    (state: RootState) => state.todo.tasks
  );

  const filteredTasks = useMemo(() => {
    if (!search.trim()) return tasks;

    return tasks.filter((task) =>
      task.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [tasks, search]);

  const handleToggleTask = useCallback(
    (id: string) => {
      dispatch(toggleTask(id));
    },
    [dispatch]
  );

  const handleAddTask = useCallback(
    (title: string) => {
      dispatch(
        addTask({
          id: Date.now().toString(),
          title,
          completed: false,
        })
      );
      setShowModal(false);
    },
    [dispatch]
  );

  const handleDeleteTask = useCallback(
    (id: string) => {
      dispatch(deleteTask(id));
    },
    [dispatch]
  );

  const renderTaskItem = useCallback(
    ({ item }) => (
      <TaskItem
        item={item}
        onDelete={handleDeleteTask}
        onToggle={handleToggleTask}
        onEdit={(id, title) => dispatch(editTask({ id, title }))}
      />
    ),
    [handleDeleteTask, handleToggleTask]
  );

  return (
    <View style={styles.container}>
      {tasks.length > 0 && (
        <SearchBox
          value={search}
          onChange={setSearch}
        />
      )}

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTaskItem}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={
          filteredTasks.length === 0
            ? styles.emptyContainer
            : undefined
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No tasks found
          </Text>
        }
      />

      <TaskButton
        onPress={() => setShowModal(true)}
      />

      <AddTask
        visible={showModal}
        onClose={() => setShowModal(false)}
        onAddTask={handleAddTask}
        tasks={tasks}
      />
    </View>
  );
};

export default TaskList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "#000",
    fontSize: 16,
  },
});