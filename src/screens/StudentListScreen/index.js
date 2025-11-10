import React, { useState, useEffect, useCallback } from 'react';
import {
  Text,
  FlatList,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  Header,
  HeaderTitle,
  SearchBar,
  ListContainer,
  ItemCard,
  Avatar,
  InfoText,
  StudentName,
  StudentRA,
  EmptyText,
  AddButton,
  AddButtonText,
} from './styles';
import HeaderComponent from '../Componentes/Header';

// --- MOCK DATA (Simulação da API de Alunos) ---
const MOCK_STUDENTS = [
  { 
    _id: 'a1b2', 
    nome: 'Ana Silva', 
    ra: '112233', 
    foto: 'https://i.pravatar.cc/100?img=1' 
  },
  { 
    _id: 'a1b3', 
    nome: 'Bruno Costa', 
    ra: '445566', 
    foto: 'https://i.pravatar.cc/100?img=2' 
  },
  { 
    _id: 'a1b4', 
    nome: 'Carla Dias', 
    ra: '778899', 
    foto: 'https://i.pravatar.cc/100?img=3' 
  },
];

// --- COMPONENTE PRINCIPAL ---

export default function StudentListScreen({ navigation }) {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState(''); // Para a barra de busca

  // --- LÓGICA DE CARREGAMENTO ---
  const fetchStudents = () => {
    console.log("Buscando lista de alunos...");
    setIsLoading(true);

    // TODO: Substituir por sua chamada real de API
    // ex: const data = await api.get(`/api/alunos?nome=${searchQuery}`);
    setTimeout(() => {
      // Simulação
      // Filtra o mock baseado na busca (simulando a query da API)
      const filtered = MOCK_STUDENTS.filter(s => 
        s.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.ra.includes(searchQuery)
      );
      setStudents(filtered);
      setIsLoading(false);
    }, 500); 
  };

  // *** HOOK CHAVE ***
  // Recarrega os dados sempre que a tela ganha foco
  useFocusEffect(
    useCallback(() => {
      fetchStudents();
    }, [searchQuery]) // Recarrega se a busca mudou
  );
  
  // (Em um app real, você provavelmente só chamaria fetchStudents() 
  // ao clicar num botão "Buscar" ou após um delay da digitação, 
  // mas para o useFocusEffect, [searchQuery] faz sentido se a busca for mantida)
  // Para simplificar, podemos deixar o array de dependência do useFocusEffect vazio
  // e chamar fetchStudents() apenas no botão de busca.
  // Vamos simplificar:
  /*
  useFocusEffect(
    useCallback(() => {
      fetchStudents(); // Sempre busca tudo ao focar
    }, [])
  );
  
  // E você adicionaria um botão "Buscar" que chama fetchStudents()
  */
  // A abordagem atual (dependência no searchQuery) é mais reativa.

  // --- Handlers ---
  
  // Navega para o formulário em modo "Criação" (sem dados)
  const handleAddNew = () => {
    navigation.navigate('StudentFormScreen');
  };

  // Navega para o formulário em modo "Edição" (passando os dados do aluno)
  const handleEdit = (studentData) => {
    navigation.navigate('StudentFormScreen', {
      studentData: studentData,
    });
  };

  // --- Renderização ---
  const renderItem = ({ item }) => (
    <ItemCard onPress={() => handleEdit(item)}>
      <Avatar source={{ uri: item.foto }} />
      <InfoText>
        <StudentName>{item.nome}</StudentName>
        <StudentRA>RA: {item.ra}</StudentRA>
      </InfoText>
    </ItemCard>
  );

  return (
    <>
      <HeaderComponent title="Gerenciar Alunos" />

      <SearchBar
        placeholder="Buscar por Nome ou RA..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <ListContainer>
        {isLoading ? (
          <ActivityIndicator size="large" color="#007bff" style={{marginTop: 20}} />
        ) : (
          <FlatList
            data={students}
            renderItem={renderItem}
            keyExtractor={(item) => item._id}
            ListEmptyComponent={
              <EmptyText>Nenhum aluno encontrado.</EmptyText>
            }
          />
        )}
      </ListContainer>

      {/* Botão flutuante para Adicionar Novo */}
      <AddButton onPress={handleAddNew}>
        <AddButtonText>+</AddButtonText>
      </AddButton>
    </>
  );
};