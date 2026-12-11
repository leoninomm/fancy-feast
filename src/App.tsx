import { useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './main';
import Auth from './pages/Auth';
import Suggestions from './pages/Suggestions';
import styled from 'styled-components';
import background from './assets/st-bg.png';

import type { User } from './utils/types';

function App() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<User | null>();

  const handleAuthStateChanged = (user: any) => {
      if (user) {
        const userObj = {
          uid: user.uid,
          name: user.displayName,
          email: user.email,
        }
        setUser(userObj);
      }
      setInitializing(false);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  }

  useEffect(() => {
      const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);
      return subscriber;
  }, []);

  if (initializing) return <Container><Button>Loading...</Button></Container>;

  return (
    <Container>
      {user ? <Suggestions user={user} handleLogout={handleLogout} /> : <Auth />}
    </Container>
  )
}

export default App

const Container = styled.div`
  display: flex;
  flex: 1;
  padding: 50px;
  justify-content: center;
  background-image: url(${background});
  background-size: cover;
`

const Button = styled.button`
  background: linear-gradient( rgba(255, 204, 123, 1) 0%, rgba(234, 168, 102, 1) 50%);
  border: 3px solid #b14c00;
  border-radius: 10px;
  width: 150px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
