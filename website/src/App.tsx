import { RouterProvider } from 'react-router';
import { router } from './routes';

export interface User {
  name: string;
  phone: string;
  email: string;
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
