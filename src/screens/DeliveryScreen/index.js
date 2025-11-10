import React, { useState, useEffect } from 'react';
import {
  FlatList,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  Header,
  HeaderTitle,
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
} from './styles';

// --- MOCK DATA (Simulação da API vinda do MongoDB/Mongoose) ---
// Note que agora usamos "_id" e o aluno vem "populado" (aninhado)
const MOCK_DATA_FROM_MONGO_API = [
    {
        _id: '67f5ab123456cdef7890abcd', // ID da Autorização (do MongoDB)
        qtde: 1,
        status: 'PENDENTE',
        aluno: { // Documento do Aluno "populado" pelo Mongoose
            _id: 'a1b2c3d4e5f6a7b8c9d0e1f2',
            nome: 'Ana Silva',
            ra: '112233',
            foto: 'https://i.pravatar.cc/100?img=1'
        }
    },
    {
        _id: '67f5ab123456cdef7890abce',
        qtde: 2,
        status: 'PENDENTE',
        aluno: {
            _id: 'a1b2c3d4e5f6a7b8c9d0e1f3',
            nome: 'Bruno Costa',
            ra: '445566',
            foto: 'https://i.pravatar.cc/100?img=2'
        }
    },
];

// --- COMPONENTE PRINCIPAL ---

export default function DeliveryScreen({ navigation }) {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);

    const [deliveries, setDeliveries] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        fetchPendingDeliveries(selectedDate);
    }, [selectedDate]);

    const fetchPendingDeliveries = (date) => {
        console.log(`Buscando entregas para: ${date.toISOString().split('T')[0]}`);
        setIsLoading(true);

        // TODO: Substituir por sua chamada real de API (Mongoose/Node)
        // ex: const data = await api.get(`/api/autorizacoes?data=${date.toISOString()}&status=PENDENTE`);
        // O Mongoose vai usar .find({...}).populate('aluno') e retornar o JSON aninhado
        setTimeout(() => {
            const today = new Date();
            if (date.toDateString() === today.toDateString()) {
                setDeliveries(MOCK_DATA_FROM_MONGO_API);
            } else {
                setDeliveries([]);
            }
            setIsLoading(false);
        }, 1000);
    };

  const onChangeDate = (event, newDate) => {
    const currentDate = newDate || selectedDate;
    setShowDatePicker(Platform.OS === 'ios');
    setSelectedDate(currentDate);
  };

    // Ação de confirmar a entrega
    const handleDeliver = (autorizacaoId) => {
        // TODO: Fazer a chamada POST para a API
        // ex: await api.post('/api/entregas', { autorizacaoId: autorizacaoId });
        // No backend (Node/Mongoose), você vai:
        // 1. Criar um novo documento 'Entrega'
        // 2. Atualizar o status da 'Autorizacao' para 'ENTREGUE'

        // Atualização otimista da UI (remove da lista)
        setDeliveries(currentDeliveries =>
            currentDeliveries.filter(item => item._id !== autorizacaoId) // <-- MUDANÇA AQUI
        );

        Alert.alert("Sucesso", "Entrega registrada!");
    };

    const renderItem = ({ item }) => (
      <ItemCard onPress={() => handleDeliver(item._id)}> 
        <StudentInfo>
          <Avatar source={{ uri: item.aluno.foto }} />
          <InfoText>
            <StudentName>{item.aluno.nome}</StudentName>
            <StudentDetails>RA: {item.aluno.ra} | Qtde: {item.qtde}</StudentDetails>
          </InfoText>
        </StudentInfo>
      </ItemCard> 
    );

    return (
      <>
        {/* O HeaderComponent reutilizável é uma boa prática */}
        <Header> 
          <HeaderTitle>Entregas Pendentes</HeaderTitle> 
        </Header> 
 
        <DateSelector onPress={() => setShowDatePicker(true)}> 
          <DateText> 
            Exibindo entregas para: {selectedDate.toLocaleDateString('pt-BR')} 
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
              data={deliveries} 
              renderItem={renderItem} 
              keyExtractor={(item) => item._id} 
              ListEmptyComponent={<EmptyText>Nenhuma entrega pendente para esta data.</EmptyText>} 
            /> 
          )} 
        </ListContainer> 
      </>
    );
}