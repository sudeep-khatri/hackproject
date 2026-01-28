import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./components/Dashboard";
import HealthAdvice from "./components/HealthAdvice";
import CarbonFootprint from "./pages/CarbonFootprint";
import CommunityReports from "./components/CommunityReports";
import HistoricalTrends from "./components/HistoricalTrends";
import CityComparison from "./components/CityComparison";
import AQIMap from "./components/AQIMap";
import AlertsManager from "./components/AlertsManager";
import PersonalScore from "./components/PersonalScore";
import SmartRecommendations from "./components/SmartRecommendations";
import ExportShare from "./components/ExportShare";
import Features from "./pages/Features";
import DashboardLayout from "./components/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/login"} component={Login} />
      <Route path={"/features"}>
        <ProtectedRoute>
          <DashboardLayout>
            <Features />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/dashboard"}>
        <ProtectedRoute>
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/health-advice"}>
        <ProtectedRoute>
          <DashboardLayout>
            <HealthAdvice />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/carbon-footprint"}>
        <ProtectedRoute>
          <DashboardLayout>
            <CarbonFootprint />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/reports"}>
        <ProtectedRoute>
          <DashboardLayout>
            <CommunityReports />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/trends"}>
        <ProtectedRoute>
          <DashboardLayout>
            <HistoricalTrends />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/comparison"}>
        <ProtectedRoute>
          <DashboardLayout>
            <CityComparison />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/map"}>
        <ProtectedRoute>
          <DashboardLayout>
            <AQIMap />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/alerts"}>
        <ProtectedRoute>
          <DashboardLayout>
            <AlertsManager />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/personal-score"}>
        <ProtectedRoute>
          <DashboardLayout>
            <PersonalScore />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/recommendations"}>
        <ProtectedRoute>
          <DashboardLayout>
            <SmartRecommendations />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/export"}>
        <ProtectedRoute>
          <DashboardLayout>
            <ExportShare />
          </DashboardLayout>
        </ProtectedRoute>
      </Route>
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ThemeProvider
          defaultTheme="light"
          // switchable
        >
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
