import styled from 'styled-components/native';

export const Container = styled.View`
  flex: 1;
  background-color: #f0f4f7;
`;

export const Content = styled.View`
  flex: 1;
  padding: 20px;
  align-items: center;
  justify-content: center;
`;

export const QuickActionCard = styled.TouchableOpacity`
  background-color: #ffffff;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 15px;
  width: 90%;
  align-items: center;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  elevation: 3;
`;

export const CardTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
`;

export const CardDescription = styled.Text`
  font-size: 14px;
  color: #666;
  text-align: center;
`;
