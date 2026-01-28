import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import Home from "./pages/Home";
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

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/features"}>
        <DashboardLayout>
          <Features />
        </DashboardLayout>
      </Route>
      <Route path={"/dashboard"}>
        <DashboardLayout>
          <Dashboard />
        </DashboardLayout>
      </Route>
      <Route path={"/health-advice"}>
        <DashboardLayout>
          <HealthAdvice />
        </DashboardLayout>
      </Route>
      <Route path={"/carbon-footprint"}>
        <DashboardLayout>
          <CarbonFootprint />
        </DashboardLayout>
      </Route>
      <Route path={"/reports"}>
        <DashboardLayout>
          <CommunityReports />
        </DashboardLayout>
      </Route>
      <Route path={"/trends"}>
        <DashboardLayout>
          <HistoricalTrends />
        </DashboardLayout>
      </Route>
      <Route path={"/comparison"}>
        <DashboardLayout>
          <CityComparison />
        </DashboardLayout>
      </Route>
      <Route path={"/map"}>
        <DashboardLayout>
          <AQIMap />
        </DashboardLayout>
      </Route>
      <Route path={"/alerts"}>
        <DashboardLayout>
          <AlertsManager />
        </DashboardLayout>
      </Route>
      <Route path={"/personal-score"}>
        <DashboardLayout>
          <PersonalScore />
        </DashboardLayout>
      </Route>
      <Route path={"/recommendations"}>
        <DashboardLayout>
          <SmartRecommendations />
        </DashboardLayout>
      </Route>
      <Route path={"/export"}>
        <DashboardLayout>
          <ExportShare />
        </DashboardLayout>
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
