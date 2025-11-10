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

export const FormContainer = styled.ScrollView`
  flex: 1;
  padding: 20px;
`;

export const FormGroup = styled.View`
  margin-bottom: 20px;
`;

export const Label = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: #555;
  margin-bottom: 8px;
`;

export const DateSelectorButton = styled.TouchableOpacity`
  background-color: #fff;
  padding: 15px;
  border-radius: 8px;
  border-width: 1px;
  border-color: #ddd;
  align-items: center;
`;

export const DateText = styled.Text`
  font-size: 16px;
  color: #007bff;
`;

export const PickerContainer = styled.View`
  background-color: #fff;
  border-radius: 8px;
  border-width: 1px;
  border-color: #ddd;
  overflow: hidden; /* Garante que o picker não vaze */
`;

export const SelectedPhoto = styled.Image`
  width: 100px;
  height: 100px;
  border-radius: 50px;
  align-self: center;
  margin-top: 10px;
  margin-bottom: 20px;
  border-width: 2px;
  border-color: #007bff;
`;

export const SliderGroup = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
`;

export const QuantityText = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #333;
  min-width: 30px;
  text-align: center;
`;

export const SaveButton = styled.TouchableOpacity`
  background-color: #28a745;
  padding: 15px;
  border-radius: 8px;
  align-items: center;
  margin-top: 20px;
`;

export const DeleteButton = styled.TouchableOpacity`
  background-color: #dc3545;
  padding: 15px;
  border-radius: 8px;
  align-items: center;
  margin-top: 10px;
`;

export const ButtonText = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: bold;
`;

export const LoadingOverlay = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #f0f4f7;
`;

export const LoadingText = styled.Text`
  margin-top: 10px;
  font-size: 16px;
  color: #555;
`;