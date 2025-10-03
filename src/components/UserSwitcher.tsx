import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useWallet, UserRole } from '@/contexts/WalletContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, Users, Eye, LogOut, User } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export const UserSwitcher = () => {
  const { isConnected, walletAddress, role, connectWallet, disconnectWallet } = useWallet();
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const roles = [
    {
      role: 'committee' as UserRole,
      icon: Shield,
      title: 'Committee Member',
      description: 'Create and manage proposals',
      color: 'text-primary',
      badge: 'Committee',
    },
    {
      role: 'student' as UserRole,
      icon: Users,
      title: 'Student',
      description: 'Vote on proposals',
      color: 'text-accent',
      badge: 'Student',
    },
    {
      role: 'observer' as UserRole,
      icon: Eye,
      title: 'Observer',
      description: 'View proposals (read-only)',
      color: 'text-muted-foreground',
      badge: 'Observer',
    },
  ];

  const handleRoleSwitch = async (newRole: UserRole) => {
    if (role === newRole) {
      setIsOpen(false);
      return;
    }

    try {
      await connectWallet(newRole);
      toast({
        title: "Role Switched",
        description: `Switched to ${roles.find(r => r.role === newRole)?.title}`,
      });
      setIsOpen(false);
    } catch (error) {
      toast({
        title: "Switch Failed",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
    toast({
      title: "Disconnected",
      description: "You have been disconnected",
    });
    setIsOpen(false);
  };

  if (!isConnected) {
    return (
      <div className="text-center space-y-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Welcome to Stellar Campus Treasury DAO</h2>
          <p className="text-muted-foreground">
            Connect your wallet to access the treasury dashboard
          </p>
        </div>
        
        <div className="grid gap-3 max-w-md mx-auto">
          {roles.map(({ role, icon: Icon, title, description, color }) => (
            <Button
              key={role}
              variant="outline"
              className="w-full justify-start h-auto py-4"
              onClick={() => handleRoleSwitch(role)}
            >
              <div className="flex items-center gap-4 w-full">
                <Icon className={`h-8 w-8 ${color}`} />
                <div className="text-left flex-1">
                  <div className="font-semibold">{title}</div>
                  <div className="text-sm text-muted-foreground">{description}</div>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Current User Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Current Session
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                {(() => {
                  const roleData = roles.find(r => r.role === role);
                  const IconComponent = roleData?.icon;
                  return IconComponent ? <IconComponent className="h-6 w-6 text-primary" /> : null;
                })()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{roles.find(r => r.role === role)?.title}</span>
                  <Badge variant="outline">{roles.find(r => r.role === role)?.badge}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {walletAddress?.substring(0, 8)}...{walletAddress?.substring(-4)}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => setIsOpen(!isOpen)}>
              Switch Role
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Role Switching Options */}
      {isOpen && (
        <Card>
          <CardHeader>
            <CardTitle>Switch Role</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {roles.map(({ role: roleOption, icon: Icon, title, description, color }) => (
                <Button
                  key={roleOption}
                  variant={role === roleOption ? "default" : "outline"}
                  className="w-full justify-start h-auto py-4"
                  onClick={() => handleRoleSwitch(roleOption)}
                  disabled={role === roleOption}
                >
                  <div className="flex items-center gap-4 w-full">
                    <Icon className={`h-8 w-8 ${color}`} />
                    <div className="text-left flex-1">
                      <div className="font-semibold">{title}</div>
                      <div className="text-sm text-muted-foreground">{description}</div>
                    </div>
                    {role === roleOption && (
                      <Badge variant="secondary">Current</Badge>
                    )}
                  </div>
                </Button>
              ))}
              
              <div className="pt-4 border-t">
                <Button 
                  variant="destructive" 
                  className="w-full"
                  onClick={handleDisconnect}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Disconnect Wallet
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
