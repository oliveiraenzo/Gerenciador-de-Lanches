import React, { useState, useEffect } from 'react';
import {
  Alert,
  ActivityIndicator,
  ScrollView,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';
import {
  FormContainer,
  FormGroup,
  Label,
  DateSelectorButton,
  DateText,
  PickerContainer,
  SelectedPhoto,
  SliderGroup,
  QuantityText,
  SaveButton,
  DeleteButton,
  ButtonText,
  LoadingOverlay,
  LoadingText,
} from './styles';
import HeaderComponent from '../Componentes/Header';

// --- MOCK DATA (Simulação da API de Alunos) ---
// Em um app real, isso viria do seu 'useEffect'
const MOCK_STUDENTS = [
  { _id: 'a1b2', nome: 'Ana Silva', ra: '112233', foto: 'https://i.pravatar.cc/150?img=1' },
  { _id: 'a1b3', nome: 'Bruno Costa', ra: '445566', foto: 'https://i.pravatar.cc/150?img=2' },
  { _id: 'a1b4', nome: 'Carla Dias', ra: '778899', foto: 'https://i.pravatar.cc/150?img=3' },
  { _id: 'a1b5', nome: 'Daniel Moreira', ra: '101010', foto: 'https://i.pravatar.cc/150?img=4' },
];

// --- COMPONENTE PRINCIPAL ---
const AuthorizationFormScreen = ({ navigation, route }) => {
  // Verifica se estamos em modo de edição
  const authorizationToEdit = route.params?.authorizationData;
  const isEditMode = !!authorizationToEdit;

  // --- State ---
  const [selectedDate, setSelectedDate] = useState(
    isEditMode ? new Date(authorizationToEdit.date) : new Date()
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  const [studentList, setStudentList] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState(
    isEditMode ? authorizationToEdit.aluno._id : null
  );
  const [quantity, setQuantity] = useState(
    isEditMode ? authorizationToEdit.qtde : 1
  );
  
  const [isLoadingStudents, setIsLoadingStudents] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- Data Fetching ---
  // Busca a lista de alunos (para o Picker) quando a tela carrega
  useEffect(() => {
    const fetchStudents = async () => {
      // TODO: Substituir pela chamada real à API
      // const data = await api.get('/api/alunos');
      // setStudentList(data);
      setTimeout(() => { // Simulação
        setStudentList(MOCK_STUDENTS);
        setIsLoadingStudents(false);
      }, 500);
    };
    fetchStudents();
  }, []);

  // --- Handlers ---
  const onChangeDate = (event, newDate) => {
    const currentDate = newDate || selectedDate;
    setShowDatePicker(Platform.OS === 'ios');
    setSelectedDate(currentDate);
  };

  const handleSubmit = async () => {
    if (!selectedStudentId) {
      Alert.alert("Erro", "Por favor, selecione um aluno.");
      return;
    }
    
    setIsSubmitting(true);
    const payload = {
      date: selectedDate.toISOString(),
      alunoId: selectedStudentId,
      qtde: quantity,
    };

    try {
      if (isEditMode) {
        // TODO: await api.put(`/api/autorizacoes/${authorizationToEdit._id}`, payload);
        console.log("Atualizando:", payload);
      } else {
        // TODO: await api.post('/api/autorizacoes', payload);
        console.log("Criando:", payload);
      }
      
      // Simulação de sucesso
      setTimeout(() => {
        setIsSubmitting(false);
        Alert.alert("Sucesso!", "Autorização salva.");
        navigation.goBack(); // Volta para a lista
      }, 1000);

    } catch (error) {
      setIsSubmitting(false);
      // VALIDAÇÃO CRÍTICA (do Requisito 2)
      if (error.response?.status === 409) { // 409 Conflict
        Alert.alert(
          "Erro de Duplicidade",
          "Este aluno já possui uma autorização para esta data."
        );
      } else {
        Alert.alert("Erro", "Não foi possível salvar a autorização.");
      }
    }
  };

  const handleDelete = () => {
    Alert.alert(
      "Confirmar Exclusão",
      "Tem certeza que deseja excluir esta autorização?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Excluir", 
          style: "destructive", 
          onPress: async () => {
            setIsSubmitting(true);
            // TODO: await api.delete(`/api/autorizacoes/${authorizationToEdit._id}`);
            // Simulação
            setTimeout(() => {
              setIsSubmitting(false);
              Alert.alert("Excluído!", "Autorização removida.");
              navigation.goBack();
            }, 1000);
          }
        }
      ]
    );
  };

  // --- Derived State ---
  // Encontra o objeto do aluno selecionado para exibir a foto
  const selectedStudent = studentList.find(s => s._id === selectedStudentId);

  // --- Render ---

  if (isLoadingStudents) {
    return (
      <LoadingOverlay>
        <ActivityIndicator size="large" color="#007bff" />
        <LoadingText>Carregando alunos...</LoadingText>
      </LoadingOverlay>
    );
  }

  return (
    <>
      <HeaderComponent title={isEditMode ? "Editar Autorização" : "Nova Autorização"} />

      <FormContainer>
        {/* 1. Seletor de Data */}
        <FormGroup>
          <Label>Data de Liberação</Label>
          <DateSelectorButton onPress={() => setShowDatePicker(true)}>
            <DateText>
              {selectedDate.toLocaleDateString('pt-BR')}
            </DateText>
          </DateSelectorButton>
          {showDatePicker && (
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display="default"
              onChange={onChangeDate}
            />
          )}
        </FormGroup>

        {/* 2. Seletor de Aluno (Combo Box) */}
        <FormGroup>
          <Label>Aluno (RA)</Label>
          <PickerContainer>
            <Picker
              selectedValue={selectedStudentId}
              onValueChange={(itemValue) => setSelectedStudentId(itemValue)}
              enabled={!isEditMode} // Trava a edição do aluno no modo de edição
            >
              <Picker.Item label="Selecione um aluno..." value={null} />
              {studentList.map(student => (
                <Picker.Item
                  key={student._id}
                  label={`${student.nome} (RA: ${student.ra})`}
                  value={student._id}
                />
              ))}
            </Picker>
          </PickerContainer>
        </FormGroup>

        {/* 3. Foto do Aluno (Requisito 2) */}
        {selectedStudent && (
          <SelectedPhoto source={{ uri: selectedStudent.foto }} />
        )}

        {/* 4. Seletor de Quantidade (Requisito 2) */}
        <FormGroup style={{marginTop: 20}}>
          <Label>Quantidade de Lanches</Label>
          <SliderGroup>
            <Slider
              style={{ flex: 1, height: 40 }} // Usar flex: 1 para ocupar o espaço restante
              minimumValue={1}
              maximumValue={3}
              step={1} // Garante apenas números inteiros
              value={quantity}
              onValueChange={setQuantity}
              minimumTrackTintColor="#007bff"
              maximumTrackTintColor="#d3d3d3"
            />
            <QuantityText>{quantity}</QuantityText>
          </SliderGroup>
        </FormGroup>

        {/* 5. Botões de Ação */}
        <SaveButton onPress={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ButtonText>Salvar</ButtonText>
          )}
        </SaveButton>

        {isEditMode && (
          <DeleteButton onPress={handleDelete} disabled={isSubmitting}>
            <ButtonText>Excluir Autorização</ButtonText>
          </DeleteButton>
        )}
      </FormContainer>
    </>
  );
};

export default AuthorizationFormScreen;