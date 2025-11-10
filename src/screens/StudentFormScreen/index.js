import React, { useState } from 'react';
import {
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
// Importando estilos do formulário de autorização, pois são muito similares
import {
  Header,
  HeaderTitle,
  FormContainer,
  FormGroup,
  Label,
  SelectedPhoto,
} from '../AuthorizationFormScreen/styles';
import {
  SaveButton,
  DeleteButton,
  ButtonText,
} from './styles';
import HeaderComponent from '../Componentes/Header';
import { TextInput } from 'react-native-gesture-handler';

const StudentFormScreen = ({ navigation, route }) => {
  const studentToEdit = route.params?.studentData;
  const isEditMode = !!studentToEdit;

  const [nome, setNome] = useState(isEditMode ? studentToEdit.nome : '');
  const [ra, setRa] = useState(isEditMode ? studentToEdit.ra : '');
  const [foto, setFoto] = useState(isEditMode ? studentToEdit.foto : '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!nome || !ra) {
      Alert.alert("Erro", "Nome e RA são obrigatórios.");
      return;
    }

    setIsSubmitting(true);
    const payload = { nome, ra, foto };

    try {
      if (isEditMode) {
        console.log("Atualizando aluno:", payload);
        // TODO: await api.put(`/api/alunos/${studentToEdit._id}`, payload);
      } else {
        console.log("Criando aluno:", payload);
        // TODO: await api.post('/api/alunos', payload);
      }

      setTimeout(() => {
        setIsSubmitting(false);
        Alert.alert("Sucesso!", "Aluno salvo.");
        navigation.goBack();
      }, 1000);

    } catch (error) {
      setIsSubmitting(false);
      Alert.alert("Erro", "Não foi possível salvar o aluno.");
    }
  };

  const handleDelete = () => {
    Alert.alert(
      "Confirmar Exclusão",
      "Tem certeza que deseja excluir este aluno?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            setIsSubmitting(true);
            // TODO: await api.delete(`/api/alunos/${studentToEdit._id}`);
            setTimeout(() => {
              setIsSubmitting(false);
              Alert.alert("Excluído!", "Aluno removido.");
              navigation.goBack();
            }, 1000);
          }
        }
      ]
    );
  };

  return (
    <>
      <HeaderComponent title={isEditMode ? "Editar Aluno" : "Novo Aluno"} />

      <FormContainer>
        <FormGroup>
          <Label>Nome Completo</Label>
          <TextInput value={nome} onChangeText={setNome} placeholder="Digite o nome do aluno" />
        </FormGroup>

        <FormGroup>
          <Label>RA (Registro do Aluno)</Label>
          <TextInput value={ra} onChangeText={setRa} placeholder="Digite o RA do aluno" keyboardType="numeric" />
        </FormGroup>

        <FormGroup>
          <Label>URL da Foto</Label>
          <TextInput value={foto} onChangeText={setFoto} placeholder="https://exemplo.com/foto.jpg" />
        </FormGroup>

        {foto ? (
          <SelectedPhoto source={{ uri: foto }} />
        ) : null}

        <SaveButton onPress={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ButtonText>Salvar</ButtonText>
          )}
        </SaveButton>

        {isEditMode && (
          <DeleteButton onPress={handleDelete} disabled={isSubmitting}>
            <ButtonText>Excluir Aluno</ButtonText>
          </DeleteButton>
        )}
      </FormContainer>
    </>
  );
};

export default StudentFormScreen;