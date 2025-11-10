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

export const SearchBar = styled.TextInput`
  padding: 10px 15px;
  margin: 10px;
  background-color: #fff;
  border-radius: 8px;
  border-width: 1px;
  border-color: #ddd;
  font-size: 16px;
`;

export const ListContainer = styled.View`
  flex: 1;
  padding: 10px;
`;

export const ItemCard = styled.TouchableOpacity`
  background-color: #ffffff;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 10px;
  flex-direction: row;
  align-items: center;
  box-shadow: 0px 2px 3px rgba(0, 0, 0, 0.05);
  elevation: 2;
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
`;

export const StudentRA = styled.Text`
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

export const AddButton = styled.TouchableOpacity`
  position: absolute;
  bottom: 30px;
  right: 30px;
  width: 60px;
  height: 60px;
  border-radius: 30px;
  background-color: #007bff;
  justify-content: center;
  align-items: center;
  elevation: 5;
`;

export const AddButtonText = styled.Text`
  color: #fff;
  font-size: 30px;
  line-height: 32px;
`;