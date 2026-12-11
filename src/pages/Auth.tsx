import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../main';
import styled from 'styled-components';

import ocn from '../assets/ocn.png';
import googleLogo from '../assets/google.png';

const Auth = () => {
    const handleGoogleSignIn = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
        } catch(error) {
            console.log(error);
        }
    }

    return (
        <Container>
            <Button onClick={handleGoogleSignIn}>
                <img src={googleLogo} style={{ width: 30 }}/>
                <span>Logar com Google</span>
            </Button>
            <Image src={ocn} />
        </Container>
    )
};

export default Auth;

const Container = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    flex: 1;
`

const Image = styled.img`
    max-height: 400px;
    position: absolute;
    top: -50px;
    right: 20px;

    @media(max-width: 480px){
        max-height: 200px;
        right: 0;
    }
`

const Button = styled.button`
    margin-top: 200px;
    background: linear-gradient( rgba(255, 204, 123, 1) 0%, rgba(234, 168, 102, 1) 50%);
    border: 3px solid #b14c00;
    border-radius: 10px;
    width: 220px;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
    cursor: pointer;

    & span {
        color: black;
    }

    @media(max-width: 480px){
        margin-top: 0;
    }
`;
