import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { auth, db } from '../firebaseConfig';
import { ref, push, onValue, remove, update } from 'firebase/database';
import { signOut } from 'firebase/auth';

const Front = ({ navigation }: any) => {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState<any[]>([]);
  const [editId, setEditId] = useState<string | null>(null);

  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;
    const todosRef = ref(db, `todos/${user.uid}/`);
    const unsubscribe = onValue(todosRef, snapshot => {
      const data = snapshot.val();
      if (data) {
        const todoList = Object.keys(data).map(key => ({
          id: key,
          ...data[key],
        }));
        setTodos(todoList);
      } else {
        setTodos([]);
      }
    });

    return () => unsubscribe();
  }, [user]);

  const addOrUpdateTodo = async () => {
    if (task.trim().length === 0 || !user) return;

    if (editId) {
      const todoRef = ref(db, `todos/${user.uid}/${editId}`);
      await update(todoRef, { text: task });
      setEditId(null);
    } else {
      const todosRef = ref(db, `todos/${user.uid}/`);
      await push(todosRef, { text: task });
    }

    setTask('');
  };

  const deleteTodo = async (id: string) => {
    if (!user) return;
    await remove(ref(db, `todos/${user.uid}/${id}`));
  };

  const editTodo = (id: string, currentText: string) => {
    setTask(currentText);
    setEditId(id);
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      {user && (
        <View style={styles.userHeader}>
          {user.photoURL && (
            <Image
              source={{ uri: user.photoURL }}
              style={styles.profileImage}
            />
          )}
          <View>
            <Text style={styles.userName}>{user.displayName}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
          <TouchableOpacity onPress={handleLogout}>
            <Text style={styles.logout}>Logout</Text>
          </TouchableOpacity>
        </View>
      )}

      <TextInput
        placeholder="Enter a task"
        value={task}
        onChangeText={setTask}
        style={styles.input}
      />
      <Button
        title={editId ? 'Update Task' : 'Add Task'}
        onPress={addOrUpdateTodo}
        color={editId ? '#ff9800' : '#2e7d32'}
      />

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Text style={styles.todoText}>{item.text}</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => editTodo(item.id, item.text)}>
                <Text style={styles.editBtn}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteTodo(item.id)}>
                <Text style={styles.deleteBtn}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9fff9' },

  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#e8f5e9',
    padding: 10,
    borderRadius: 10,
  },
  profileImage: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  userName: { fontSize: 16, fontWeight: 'bold', color: '#2e7d32' },
  userEmail: { fontSize: 12, color: '#555' },
  logout: { color: 'red', marginLeft: '40', fontWeight: 'bold' },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
  },

  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  todoText: { fontSize: 16, flex: 1 },
  actions: { flexDirection: 'row', gap: 10 },
  editBtn: { color: '#ff9800', fontWeight: 'bold', marginRight: 10 },
  deleteBtn: { color: 'red', fontWeight: 'bold' },
});

export default Front;
