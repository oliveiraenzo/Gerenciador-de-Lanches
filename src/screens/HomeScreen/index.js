import React from 'react';
import {
  Container,
  Content,
  QuickActionCard,
  CardTitle,
  CardDescription,
} from './styles';
import HeaderComponent from '../Componentes/Header';

export default function HomeScreen({ navigation }) {
  function goToDelivery() {
    navigation.navigate('DeliveryScreen');
  }

  function goToAuthorization() {
    navigation.navigate('AuthorizationListScreen');
  }

  function goToStudents() {
    // Corrigido: A rota em App.js é 'StudentListScreen'
    navigation.navigate('StudentListScreen');
  }

  function goToReport() {
    navigation.navigate('ReportScreen');
  }

  return (
    <Container>
      <HeaderComponent title="Tela Inicial" />
      <Content>
        <QuickActionCard onPress={goToDelivery}>
          <CardTitle>Registrar Entrega</CardTitle>
          <CardDescription>Escanear o QR Code do aluno para entregar o lanche.</CardDescription>
        </QuickActionCard>

        <QuickActionCard onPress={goToAuthorization}>
          <CardTitle>Gerenciar Autorizações</CardTitle>
          <CardDescription>Criar, editar ou remover autorizações de retirada.</CardDescription>
        </QuickActionCard>

        <QuickActionCard onPress={goToStudents}>
          <CardTitle>Gerenciar Alunos</CardTitle>
          <CardDescription>Adicionar, editar ou visualizar informações dos alunos.</CardDescription>
        </QuickActionCard>

        <QuickActionCard onPress={goToReport}>
          <CardTitle>Relatório de Entregas</CardTitle>
          <CardDescription>Visualizar o relatório de lanches entregues por data.</CardDescription>
        </QuickActionCard>
      </Content>
    </Container>
  );
}