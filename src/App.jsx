import { useEffect } from "react";

import AppRoutes from "./routes/AppRoutes";

import { trainModel } from "./ml/priorityModel";

function App() {

  useEffect(() => {
    const initializeML =
      async () => {
        try {
          await trainModel();

          console.log(
            "ML Model Trained Successfully"
          );
        } catch (error) {
          console.error(
            "ML Training Error:",
            error
          );
        }
      };

    initializeML();
  }, []);

  return (
    <div>
      <AppRoutes />
    </div>
  );
}

export default App;