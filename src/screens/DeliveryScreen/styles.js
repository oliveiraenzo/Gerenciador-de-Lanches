import styled from 'styled-components/native';

export const Header = styled.View`
  padding: 20px;
  background-color: #fff;
  border-bottom-width: 1px;
  border-bottom-color: #ddd;
`;

export const HeaderTitle = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: #333;
`;

export const DateSelector = styled.TouchableOpacity`
  padding: 15px 20px;
  background-color: #fff;
  border-bottom-width: 1px;
  border-bottom-color: #ddd;
`;

export const DateText = styled.Text`
  font-size: 18px;
  font-weight: 500;
  color: #007bff;
  text-align: center;
`;

export const ListContainer = styled.View`
  flex: 1; /* Ocupa todo o espaço disponível */
  padding: 10px;
`;

// Alterado de View para TouchableOpacity para permitir o 'onPress'
export const ItemCard = styled.TouchableOpacity`
  background-color: #ffffff;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 10px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between; /* Para espaçar o conteúdo e o botão */
  box-shadow: 0px 2px 3px rgba(0, 0, 0, 0.05);
  elevation: 2;
`;

export const StudentInfo = styled.View`
  flex-direction: row;
  align-items: center;
  flex: 1; /* Permite que o texto ocupe o espaço restante */
`;

export const Avatar = styled.Image`
  width: 50px;
  height: 50px;
  border-radius: 25px;
  margin-right: 15px;
`;

export const InfoText = styled.View`
  flex: 1;
`;

export const StudentName = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #333;
`;

export const StudentDetails = styled.Text`
  font-size: 14px;
  color: #666;
`;

export const EmptyText = styled.Text`
  font-size: 16px;
  color: #777;
  text-align: center;
  margin-top: 50px;
  padding: 20px;
`;