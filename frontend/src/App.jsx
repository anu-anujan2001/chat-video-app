import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import OnboardingPage from "./pages/OnboardingPage";
import CallPage from "./pages/CallPage";
import ChatPage from "./pages/ChatPage";
import NotificationsPage from "./pages/NotificationsPage";
import { Toaster } from "react-hot-toast";
import PageLoader from "./components/PageLoader";
import useAuthUser from "./hooks/useAuthUser";
import Layout from "./components/Layout";
import useThemeStore from "./store/useThemeStore";



function App() {

  // const { data: authData ,isLoading,error } = useQuery({
  //   queryKey: ['authUser'],
  //   queryFn: getAuthUser,
  //   retry: false, // Don't retry on failure
  // });

  const { authUser, isLoading } = useAuthUser();

  const isAuthenticated = Boolean(authUser); // Convert authUser to a boolean to check if the user is authenticated
  const isOnboarded = authUser?.isOnboarded; // Check if the user has completed onboarding
  const {theme} = useThemeStore();
  

  console.log("Current User:", authUser);
  console.log("Is Authenticated:", isAuthenticated);
  console.log("Is Onboarded:", isOnboarded);

  if (isLoading) {
    return <PageLoader />;
  }
  return (
    <div className="h-screen" data-theme={theme}>
      <Routes>
        <Route path="/" element={isAuthenticated && isOnboarded ? (<Layout showSidebar={true}><HomePage /></Layout>) : (<Navigate to={isAuthenticated ? "/onboarding" : "/login"} />)} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <LoginPage />} />
        <Route path="/signup" element={isAuthenticated ? <Navigate to="/" /> : <SignUpPage />} />
        <Route path="/onboarding" element={isAuthenticated ? (!isOnboarded ? <OnboardingPage /> : <Navigate to="/" />) : <Navigate to="/login" />} />
        <Route
          path="/call/:id"
          element={
            isAuthenticated && isOnboarded ? (
              <CallPage />
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route path="/chat/:id" element={
          isAuthenticated && isOnboarded ? (
            <Layout showSidebar={false}>
              <ChatPage />
            </Layout>
          ) : (
            <Navigate to={isAuthenticated ? "/onboarding" : "/login"} />
          )
        } />
        <Route path="/notifications" element={isAuthenticated && isOnboarded ? (<Layout showSidebar={true}><NotificationsPage /></Layout>) : (<Navigate to={isAuthenticated ? "/onboarding" : "/login"} />)} />
      </Routes>

      <Toaster /> 
      
    </div>
  );
}

export default App