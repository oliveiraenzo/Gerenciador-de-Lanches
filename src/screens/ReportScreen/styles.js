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

export const TableContainer = styled.View`
  flex: 1;
  padding: 10px;
  background-color: #fff;
  margin: 10px;
  border-radius: 8px;
  box-shadow: 0px 2px 3px rgba(0, 0, 0, 0.05);
  elevation: 2;
`;

export const TableHeader = styled.View`
  flex-direction: row;
  background-color: #e9ecef;
  padding: 10px 5px;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  border-bottom-width: 1px;
  border-bottom-color: #dee2e6;
`;

export const HeaderColumn = styled.Text`
  font-weight: bold;
  font-size: 14px;
  color: #333;
  text-align: center;
  flex: ${(props) => props.flex || 1};
`;

export const TableRow = styled.View`
  flex-direction: row;
  padding: 12px 5px;
  border-bottom-width: 1px;
  border-bottom-color: #eee;
`;

export const Column = styled.Text`
  font-size: 14px;
  color: #555;
  text-align: center;
  flex: ${(props) => props.flex || 1};
`;

export const EmptyText = styled.Text`
  font-size: 16px;
  color: #777;
  text-align: center;
  margin-top: 50px;
  padding: 20px;
`;
