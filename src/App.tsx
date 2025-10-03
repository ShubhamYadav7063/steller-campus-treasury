import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { WalletProvider } from "@/contexts/WalletContext";
import { ProposalsProvider } from "@/contexts/ProposalsContext";
import { NotificationsProvider } from "@/contexts/NotificationsContext";
import { RewardsProvider } from "@/contexts/RewardsContext";
import { AnalyticsProvider } from "@/contexts/AnalyticsContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { PersistentDataProvider } from "@/contexts/PersistentDataContext";
import { StoreProvider } from "@/contexts/StoreContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <LanguageProvider>
        <WalletProvider>
          <PersistentDataProvider>
            <ProposalsProvider>
              <NotificationsProvider>
                <RewardsProvider>
                  <AnalyticsProvider>
                    <StoreProvider>
                      <TooltipProvider>
                        <Toaster />
                        <Sonner />
                        <BrowserRouter>
                          <Routes>
                            <Route path="/" element={<Index />} />
                            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                            <Route path="*" element={<NotFound />} />
                          </Routes>
                        </BrowserRouter>
                        </TooltipProvider>
                      </StoreProvider>
                    </AnalyticsProvider>
                  </RewardsProvider>
                </NotificationsProvider>
              </ProposalsProvider>
            </PersistentDataProvider>
          </WalletProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );

export default App;
