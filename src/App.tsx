import { RouterProvider } from "react-router-dom";
import router from "./router";
import { ThemeProvider } from "./providers/theme-provider";
import { Provider } from "react-redux";
import { store } from "./app/store";

const App = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </ThemeProvider>
  );
};

export default App;
