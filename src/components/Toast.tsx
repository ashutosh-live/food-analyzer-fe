import { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { useAppDispatch, useAppSelector } from '../hooks';
import { removeNotification } from '../slices/toast';

const ToastNotification = () => {
  const dispatch = useAppDispatch();
  const toastState = useAppSelector((state) => state.toast);
  useEffect(() => {
    dispatch(removeNotification());
  });
  toast.dismiss();
  if (toastState.toatType == 'notify') {
    toast.success(toastState.data);
  }
  return (
    <div>
      <ToastContainer className="" autoClose={7000} />
    </div>
  );
};
export default ToastNotification;
