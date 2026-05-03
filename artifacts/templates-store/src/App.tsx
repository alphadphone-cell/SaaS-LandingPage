import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { CartProvider } from "@/context/cart-context";
import { WaitlistProvider } from "@/context/waitlist-context";
import { CartDrawer } from "@/components/cart/CartDrawer";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/LandingPage";
import AdminPage from "@/pages/AdminPage";
import CheckoutSuccess from "@/pages/CheckoutSuccess";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/admin" component={AdminPage} />
      <Route path="/checkout/success" component={CheckoutSuccess} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="flowkit-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WaitlistProvider>
            <CartProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Router />
              </WouterRouter>
              <CartDrawer />
            </CartProvider>
          </WaitlistProvider>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
