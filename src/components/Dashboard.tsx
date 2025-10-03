import { useWallet } from '@/contexts/WalletContext';
import { CommitteeDashboard } from './CommitteeDashboard';
import { StudentDashboard } from './StudentDashboard';
import { ObserverDashboard } from './ObserverDashboard';
import { UserSwitcher } from './UserSwitcher';

export const Dashboard = () => {
  const { role, isConnected } = useWallet();

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-8">
        <UserSwitcher />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <UserSwitcher />
      
      {role === 'committee' && <CommitteeDashboard />}
      {role === 'student' && <StudentDashboard />}
      {role === 'observer' && <ObserverDashboard />}
      {!role && (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Role Not Assigned</h2>
          <p className="text-muted-foreground">
            Please select a role above to access the dashboard
          </p>
        </div>
      )}
    </div>
  );
};

