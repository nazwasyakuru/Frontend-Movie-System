import {
BrowserRouter,
Routes,
Route
}
from "react-router-dom";

import Landing from "./pages/Landing";
import Onboarding from "./pages/Onboarding";
import Recommendation from "./pages/Recommendation";

function App(){

return(

<BrowserRouter>

<Routes>

<Route
path="/"
element={<Landing/>}
/>

<Route
path="/onboarding"
element={<Onboarding/>}
/>

<Route
path="/recommendation"
element={<Recommendation/>}
/>

</Routes>

</BrowserRouter>

)

}

export default App;