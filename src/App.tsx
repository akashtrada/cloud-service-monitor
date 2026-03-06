import React from "react";
import {Provider} from "react-redux";
import {ThemeProvider} from "@mui/material/styles";
import {CssBaseline} from "@mui/material";
import {Route, Routes, BrowserRouter} from "react-router-dom";
import {ROUTE_HOME} from "./base/plus/ConstantPlus";
import {muiTheme} from "./base/plus/ThemePlus";
import store from "./store/store";
import PageCtxProvider from "./nucleus/appCtx/CtxPage";
import UiHomePage from "./routes/home/UiHomePage";

const App = () => (
  <Provider store={store}>
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <BrowserRouter>
        <RealApp />
      </BrowserRouter>
    </ThemeProvider>
  </Provider>
);

function RealApp()
{
  return (
    <PageCtxProvider>
      <Routes>
        <Route path={ROUTE_HOME} element={<UiHomePage />} />
      </Routes>
    </PageCtxProvider>
  );
}

export default App;