import React, { useCallback, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppDispatch } from '../../../core/store/hooks';
import { addRequest } from '../store/smartCareSlice';
import type { AddRequestForm } from '../schemas/addRequestSchema';
import AddRequestFormComponent from '../components/AddRequestForm';
import { ScreenSurface } from '../../../shared/components/Screen';
import Toast from '../../../shared/components/Toast';
import { SMART_CARE_ROUTES, type SmartCareStackParamList } from '../navigation/routes';

type AddRequestScreenProps = NativeStackScreenProps<
  SmartCareStackParamList,
  typeof SMART_CARE_ROUTES.ADD_REQUEST
>;

const AddRequestScreen = ({ navigation }: AddRequestScreenProps) => {
  const dispatch = useAppDispatch();
  const [toastVisible, setToastVisible] = useState(false);

  const handleAddRequest = useCallback(
    (data: AddRequestForm) => {
      dispatch(addRequest(data));
      setToastVisible(true);
    },
    [dispatch],
  );

  const handleToastHide = useCallback(() => {
    setToastVisible(false);
    navigation.goBack();
  }, [navigation]);

  return (
    <ScreenSurface edges={['bottom']}>
      <AddRequestFormComponent onSubmit={handleAddRequest} />
      <Toast
        visible={toastVisible}
        message='Request submitted successfully'
        onHide={handleToastHide}
      />
    </ScreenSurface>
  );
};

export default AddRequestScreen;
