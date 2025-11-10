import React, { useState, useEffect, useCallback } from 'react';
import {
  Text,
  FlatList,
  ActivityIndicator,
  Platform,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useFocusEffect } from '@react-navigation/native';
import Orientation from 'react-native-orientation-locker';
import {
  Header,
  HeaderTitle,
  DateSelector,
  DateText,
  TableContainer,
  TableHeader,
  HeaderColumn,
  TableRow,
  Column,
  EmptyText,
} from './styles';
import HeaderComponent from '../Componentes/Header';

// --- MOCK DATA (Simulação da API de Entregas) ---
const MOCK_DELIVERED_ITEMS = [
  {
    _id: 'entrega_001',
    deliveryTimestamp: '2025-11-10T12:30:00Z',
    autorizacao: {
      qtde: 1,
      aluno: {
        nome: 'Ana Silva',
        ra: '112233',
      },
    },
  },
  {
    _id: 'entrega_002',
    deliveryTimestamp: '2025-11-10T12:32:00Z',
    autorizacao: {
      qtde: 2,
      aluno: {
        nome: 'Bruno Costa',
        ra: '445566',
      },
    },
  },
  {
    _id: 'entrega_003',
    deliveryTimestamp: '2025-11-10T12:35:00Z',
    autorizacao: {
      qtde: 1,
      aluno: {
        nome: 'Carla Dias',
        ra: '778899',
      },
    },
  },
];

const ReportScreen = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [deliveredItems, setDeliveredItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // O código abaixo foi comentado para evitar o erro 'lockToLandscape of null'.
  // Para reativar, é necessário garantir que a biblioteca 'react-native-orientation-locker'
  // esteja corretamente linkada ao projeto nativo (Android/iOS) e reconstruir o app.
  // useFocusEffect(useCallback(() => { ... }, []));


  useEffect(() => {
    fetchReport(selectedDate);
  }, [selectedDate]);

  const fetchReport = (date) => {
    const dateString = date.toISOString().split('T')[0];
    console.log(`Buscando relatório de entregas para: ${dateString}`);
    setIsLoading(true);

    setTimeout(() => {
      const today = new Date();
      if (date.toDateString() === today.toDateString()) {
        setDeliveredItems(MOCK_DELIVERED_ITEMS);
      } else {
        setDeliveredItems([]);
      }
      setIsLoading(false);
    }, 500);
  };

  const onChangeDate = (event, newDate) => {
    const currentDate = newDate || selectedDate;
    setShowDatePicker(Platform.OS === 'ios');
    setSelectedDate(currentDate);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderItem = ({ item }) => (
    <TableRow>
      <Column flex={2.5}>{item.autorizacao.aluno.nome}</Column>
      <Column flex={1.5}>{item.autorizacao.aluno.ra}</Column>
      <Column flex={0.5}>{item.autorizacao.qtde}</Column>
      <Column flex={1}>{formatTime(item.deliveryTimestamp)}</Column>
    </TableRow>
  );

  return (
    <>
      <HeaderComponent title="Relatório de Entregas" />
      
      <DateSelector onPress={() => setShowDatePicker(true)}>
        <DateText>
          Exibindo entregas de: {selectedDate.toLocaleDateString('pt-BR')}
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

      <TableContainer>
        <TableHeader>
          <HeaderColumn flex={2.5}>Aluno</HeaderColumn>
          <HeaderColumn flex={1.5}>RA</HeaderColumn>
          <HeaderColumn flex={0.5}>Qtde</HeaderColumn>
          <HeaderColumn flex={1}>Hora da Entrega</HeaderColumn>
        </TableHeader>

        {isLoading ? (
          <ActivityIndicator
            size="large"
            color="#007bff"
            style={{ marginTop: 20 }}
          />
        ) : (
          <FlatList
            data={deliveredItems}
            renderItem={renderItem}
            keyExtractor={(item) => item._id}
            ListEmptyComponent={
              <EmptyText>Nenhum lanche entregue nesta data.</EmptyText>
            }
          />
        )}
      </TableContainer>
    </>
  );
};

export default ReportScreen;