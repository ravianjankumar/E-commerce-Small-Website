import { Box } from "@chakra-ui/react";
import { Route, Routes } from "react-router-dom";
import { ChakraProvider } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";

import Homepage from "./pages/Homepage.jsx";
import CreatePage from "./pages/CreatePage.jsx";
import Navbar from "./components/ui/Navbar.jsx";

function App() {
  return (
    <Box minH={"100vh"}>
      <Navbar /> 
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/create' element={<CreatePage />} />
      </Routes>
    </Box>
  );
}
export default App;