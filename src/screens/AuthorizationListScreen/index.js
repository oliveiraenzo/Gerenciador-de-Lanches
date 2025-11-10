import React, { useState, useEffect, useCallback } from 'react';
import {
  FlatList,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useFocusEffect } from '@react-navigation/native';
import {
  DateSelector,
  DateText,
  ListContainer,
  ItemCard,
  StudentInfo,
  Avatar,
  InfoText,
  StudentName,
  StudentDetails,
  EmptyText,
  AddButton,
  AddButtonText,
} from './styles';
import HeaderComponent from '../Componentes/Header';

// --- MOCK DATA (Simulação da API para uma data específica) ---
// Simula os alunos JÁ AUTORIZADOS para a data selecionada
const MOCK_AUTHORIZATIONS = [
  {
    _id: '67f5ab123456cdef7890abcd',
    date: new Date().toISOString(), // Data de hoje
    qtde: 1,
    aluno: {
      _id: 'a1b2',
      nome: 'Ana Silva',
      ra: '112233',
      foto: 'https://i.pravatar.cc/100?img=1',
    },
  },
  {
    _id: '67f5ab123456cdef7890abce',
    date: new Date().toISOString(),
    qtde: 2,
    aluno: {
      _id: 'a1b3',
      nome: 'Bruno Costa',
      ra: '445566',
      foto: 'https://i.pravatar.cc/100?img=2',
    },
  },
];

// --- COMPONENTE PRINCIPAL ---

const AuthorizationListScreen = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [authorizations, setAuthorizations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // --- LÓGICA DE CARREGAMENTO ---
  // Esta função será chamada para buscar os dados
  const fetchAuthorizations = (date) => {
    const dateString = date.toISOString().split('T')[0];
    console.log(`Buscando autorizações para: ${dateString}`);
    setIsLoading(true);

    // TODO: Substituir por sua chamada real de API
    // ex: const data = await api.get(`/api/autorizacoes?data=${dateString}`);
    setTimeout(() => {
      // Simulação: só retorna dados se for "hoje"
      const today = new Date();
      if (date.toDateString() === today.toDateString()) {
        setAuthorizations(MOCK_AUTHORIZATIONS);
      } else {
        setAuthorizations([]); // Zera a lista para outras datas
      }
      setIsLoading(false);
    }, 500); // Simula 0.5s de loading
  };

  // *** HOOK CHAVE ***
  // useFocusEffect é executado toda vez que o usuário volta para esta tela.
  // Usamos 'useCallback' por performance, como recomendado pela documentação.
  useFocusEffect(
    useCallback(() => {
      // A lógica que você quer rodar quando a tela ganha foco
      fetchAuthorizations(selectedDate);
    }, [selectedDate]) // Dependência: re-executa se a data mudou
  );

  // --- Handlers ---
  const onChangeDate = (event, newDate) => {
    const currentDate = newDate || selectedDate;
    setShowDatePicker(Platform.OS === 'ios');
    setSelectedDate(currentDate);
  };

  // Navega para o formulário em modo "Criação" (sem dados)
  const handleAddNew = () => {
    navigation.navigate('AuthorizationFormScreen');
  };

  // Navega para o formulário em modo "Edição" (passando os dados)
  const handleEdit = (authorizationData) => {
    navigation.navigate('AuthorizationFormScreen', {
      authorizationData: authorizationData,
    });
  };

  // --- Renderização ---
  const renderItem = ({ item }) => (
    <ItemCard onPress={() => handleEdit(item)}>
      <StudentInfo>
        <Avatar source={{ uri: item.aluno.foto }} />
        <InfoText>
          <StudentName>{item.aluno.nome}</StudentName>
          <StudentDetails>RA: {item.aluno.ra} | Qtde: {item.qtde}</StudentDetails>
        </InfoText>
      </StudentInfo>
      {/* Pode adicionar um ícone de "editar" (>) aqui se quiser */}
    </ItemCard>
  );

  return (
    <>
      <HeaderComponent title="Autorizações" />
      
      <DateSelector onPress={() => setShowDatePicker(true)}>
        <DateText>
          Ver autorizações para: {selectedDate.toLocaleDateString('pt-BR')}
        </DateText>
      </DateSelector>

      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display="default"
          onChange={onChangeDate}
        />
      )}

      <ListContainer>
        {isLoading ? (
          <ActivityIndicator size="large" color="#007bff" />
        ) : (
          <FlatList
            data={authorizations}
            renderItem={renderItem}
            keyExtractor={(item) => item._id}
            ListEmptyComponent={
              <EmptyText>Nenhuma autorização encontrada para esta data.</EmptyText>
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

export default AuthorizationListScreen;