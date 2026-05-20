import { Outlet } from 'react-router-dom';
import EmployeeBottomNav from './EmployeeBottomNav';
import ToastContainer, { useToast } from './Toast';

export default function EmployeeLayout() {
  const { toasts, addToast } = useToast();
  
  return (
    <div className="min-h-screen bg-[#1a1a1a] flex justify-center">
      <div className="w-full max-w-[430px] bg-[#0a0a0a] h-screen flex flex-col overflow-hidden">
        {/* Sisältöalue - skrollattava */}
        <div className="flex-1 overflow-y-auto">
          <Outlet context={{ addToast }} />
        </div>
        
        {/* Navigaatio - aina näkyvissä alareunassa */}
        <EmployeeBottomNav />
      </div>
      <ToastContainer toasts={toasts} />
    </div>
  );
}