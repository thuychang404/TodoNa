import { StatusBar } from "expo-status-bar";
import React, { useState, useEffect } from "react";
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const App = () => {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    // Load tasks từ AsyncStorage khi khởi động
    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            const storedTasks = await AsyncStorage.getItem("tasks");
            if (storedTasks) setTasks(JSON.parse(storedTasks));
        } catch (error) {
            Alert.alert("Lỗi", "Không thể tải dữ liệu");
        }
    };

    const saveTasks = async (newTasks) => {
        try {
            await AsyncStorage.setItem("tasks", JSON.stringify(newTasks));
        } catch (error) {
            Alert.alert("Lỗi", "Không thể lưu dữ liệu");
        }
    };

    const addTask = () => {
        if (task.trim()) {
            const newTasks = [
                ...tasks,
                { id: Date.now().toString(), text: task, completed: false },
            ];
            setTasks(newTasks);
            saveTasks(newTasks);
            setTask("");
        }
    };

    const toggleCompletion = (id) => {
        const newTasks = tasks.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item
        );
        setTasks(newTasks);
        saveTasks(newTasks);
    };

    const deleteTask = (id) => {
        const newTasks = tasks.filter((item) => item.id !== id);
        setTasks(newTasks);
        saveTasks(newTasks);
    };

    const renderTask = ({ item }) => (
        <View style={styles.taskItem}>
            <TouchableOpacity onPress={() => toggleCompletion(item.id)}>
                <Text
                    style={[
                        styles.taskText,
                        item.completed && styles.completedTask,
                    ]}
                >
                    {item.text}
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteTask(item.id)}
            >
                <Text style={styles.deleteText}>Xóa</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Todo List</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={task}
                    onChangeText={setTask}
                    placeholder="Nhập công việc mới..."
                />
                <TouchableOpacity style={styles.addButton} onPress={addTask}>
                    <Text style={styles.addText}>Thêm</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={tasks}
                renderItem={renderTask}
                keyExtractor={(item) => item.id}
                style={styles.list}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 40,
        backgroundColor: "#f5f5f5",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
    },
    inputContainer: {
        flexDirection: "row",
        marginBottom: 20,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 10,
        borderRadius: 5,
        backgroundColor: "white",
    },
    addButton: {
        backgroundColor: "#007bff",
        padding: 10,
        borderRadius: 5,
        marginLeft: 10,
        justifyContent: "center",
    },
    addText: {
        color: "white",
        fontWeight: "bold",
    },
    list: {
        flex: 1,
    },
    taskItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
        backgroundColor: "white",
    },
    taskText: {
        fontSize: 16,
        flex: 1,
    },
    completedTask: {
        textDecorationLine: "line-through",
        color: "#888",
    },
    deleteButton: {
        backgroundColor: "#dc3545",
        padding: 8,
        borderRadius: 5,
    },
    deleteText: {
        color: "white",
        fontWeight: "bold",
    },
});

export default App;
