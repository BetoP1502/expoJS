/*import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
*/

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert, // Usado para exibir o alerta
} from 'react-native';

// --- Componente principal ---
const TaskList = () => {
  // --- MUDANÇA 1: Estados separados para título e descrição ---
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // --- MUDANÇA 2: Estrutura da lista de tarefas atualizada ---
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Migrar para React Native (Pessoa 2)',
      description: 'Pessoa 2 será responsável por migrar este app para RN com Expo (JS e TS).',
    },
    {
      id: 2,
      title: 'Fazer build do .apk (Pessoa 3)',
      description: 'Pessoa 3 fará a versão RN Puro e o build final.',
    },
  ]);

  // --- MUDANÇA 3: Lógica de adicionar tarefa atualizada ---
  const handleAddTask = () => {
    // Título é obrigatório
    if (title.trim() === '') {
      Alert.alert('Atenção', 'Por favor, insira um título para a tarefa.'); // Usando Alert de RN
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title, // Pega do estado 'title'
      description: description, // Pega do estado 'description'
    };

    setTasks([newTask, ...tasks]); // Adiciona a nova tarefa no início da lista

    // Limpa os dois inputs
    setTitle('');
    setDescription('');
  };

  // Função para remover (continua igual)
  const handleRemoveTask = (idToRemove) => {
    const updatedTasks = tasks.filter((task) => task.id !== idToRemove);
    setTasks(updatedTasks);
  };

  // --- MUDANÇA 5: Componente de renderização de item (usado pelo FlatList) ---
  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      {/* Conteúdo da tarefa (título + descrição) */}
      <View style={styles.taskContent}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={styles.taskDescription}>{item.description}</Text>
      </View>

      {/* Botão de remover */}
      <TouchableOpacity
        onPress={() => handleRemoveTask(item.id)}
        style={styles.removeButton}
      >
        <Text style={styles.removeButtonText}>Remover</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Lista de Tarefas (Projeto)</Text>

      {/* --- MUDANÇA 4: Formulário atualizado (usando View e TextInput) --- */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle} // RN usa onChangeText em vez de onChange
          placeholder="Título da Tarefa"
          placeholderTextColor="#999"
        />
        <TextInput
          style={[styles.input, styles.textarea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Descrição (100 caracteres)"
          placeholderTextColor="#999"
          maxLength={100}
          multiline={true} // Permite múltiplas linhas
          numberOfLines={3} // Sugere 3 linhas iniciais
        />
        <TouchableOpacity onPress={handleAddTask} style={styles.addButton}>
          <Text style={styles.addButtonText}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      {/* --- MUDANÇA 5: Lista de tarefas atualizada (usando FlatList) --- */}
      {/* FlatList é o padrão para listas longas em RN, mais performático que um simples map */}
      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        style={styles.listContainer}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

// --- Estilização (Substitui o CSS) ---
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa a tela inteira
    paddingTop: 50, // Espaço superior para status bar
    paddingHorizontal: 20,
    backgroundColor: '#f0f0f0',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  form: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  textarea: {
    height: 80, // Altura maior para a descrição
    textAlignVertical: 'top', // Alinha o texto no topo
    paddingTop: 10,
  },
  addButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContainer: {
    flex: 1,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  taskContent: {
    flex: 1, // Permite que o conteúdo ocupe o espaço restante
    marginRight: 10,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  taskDescription: {
    fontSize: 14,
    color: '#666',
  },
  removeButton: {
    backgroundColor: '#dc3545',
    padding: 8,
    borderRadius: 4,
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default TaskList;