import { ThemeProvider } from '@mui/material/styles';
import { RouterProvider } from "react-router-dom";
import { theme } from "./store/ThemeContext.js";
import router from './routes/router.js';

// let dnaSequence = "AAAAACCCCCAAAAACCCCCCAAAAAGGGTT";
// function findRepeatedDnaSequence() {
//   let seen = new Set();
//   let output = new Set();
//   for (let r = 0; r <= dnaSequence.length - 10; r++) {
//     const result = dnaSequence.slice(r, r + 10);

//     if (seen.has(result)) {
//       output.add(result);
//     } else {
//       seen.add(result);
//     }
//   }
//   console.log(output);
//   return [...output];
// }

function App() {
  return (
    <div className="App">
   <ThemeProvider theme={theme}> 
    <RouterProvider router={router}>
       </RouterProvider>
      </ThemeProvider>
    </div>
  );
}

export default App;
