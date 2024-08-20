import { RouterProvider } from "react-router-dom";
import router from "./router";
import { ThemeProvider } from "./providers/theme-provider";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { Toaster } from "@/components/ui/toaster";

const App = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Provider store={store}>
        <RouterProvider router={router} />
        <Toaster />
      </Provider>
    </ThemeProvider>
  );
};

export default App;
