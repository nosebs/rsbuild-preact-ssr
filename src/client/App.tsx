import { useState } from "preact/hooks";
import "./App.css";
import {
  ErrorBoundary,
  lazy,
  LocationProvider,
  Route,
  Router,
} from "preact-iso";
import { StatusContext } from "./ctx/StatusContext";

const IndexPage = lazy(() => import("./pages/index"));
const NotFoundPage = lazy(() => import("./pages/NotFound"));

export default function App({ statusRef }: { statusRef?: { current: number } } = {}) {
  return (
    <StatusContext.Provider
      value={{
        set: (code) => {
          if (statusRef) statusRef.current = code;
        },
      }}
    >
      <LocationProvider>
        <Router>
          <Route path="/" component={IndexPage} />
          <Route default component={NotFoundPage} />
        </Router>
      </LocationProvider>
    </StatusContext.Provider>
  );
}
