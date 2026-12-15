import { useState, useEffect } from "react";
import { collection, onSnapshot, addDoc, updateDoc, doc } from "firebase/firestore";
import { db } from "../main";
import Tabs from "../components/Tabs";
import styled from "styled-components";
import heart from '../assets/transgender.png';
import poop from '../assets/poop.png';
import { Vote } from "../utils/types";
import type { Tab } from "../utils/types";

import type { Suggestion, User } from "../utils/types";

type Props = {
    user: User;
    handleLogout: () => void;
}

const Suggestions = ({ user, handleLogout }: Props) => {
    const [newSuggestion, setNewSuggestion] = useState('');
    const [suggestions, setSuggentions] = useState<Array<Suggestion>>([]);
    const [currentTab, setCurrentTab] = useState<Tab>(0);

    useEffect(() => {
        const suggestionsRef = collection(db, 'Suggestions');
        const unsubscribe = onSnapshot(suggestionsRef, (snap: any) => {
            if (snap.docs.length) {
                const loadedDocs: Array<Suggestion> = [];
                snap.docs.map((doc: any) => loadedDocs.push({ ...doc.data(), id: doc.id }));
                loadedDocs.sort((doc1, doc2) => doc2.votes - doc1.votes);
                setSuggentions(loadedDocs);
            }
        })

        return () => unsubscribe();
    }, []);

    const addSuggestion = async () => {
        if (newSuggestion) {
            await addDoc(collection(db, 'Suggestions'), {
                name: newSuggestion,
                type: currentTab,
                votes: 1,
                voted: [{
                    uid: user.uid,
                    type: Vote.Up,
                }]
            });

            setNewSuggestion('');
        }
    }

    const upVote = async (suggestion: Suggestion) => {
        let totalVotes = suggestion.votes;

        const hasVoted = suggestion.voted.find((v) => v.uid === user.uid);
        const otherVotes = suggestion.voted.filter((v) => v.uid !== user.uid);

        if (!hasVoted) {
            totalVotes ++;
            otherVotes.push({ uid: user.uid, type: Vote.Up});
        }
        else if (hasVoted.type === Vote.Down) {
            totalVotes += 2;
            otherVotes.push({ uid: user.uid, type: Vote.Up});
        } else {
            totalVotes --;
        }

        
        await updateDoc(doc(collection(db, 'Suggestions'), suggestion.id), {
            votes: totalVotes,
            voted: otherVotes,
        });
    };

    const downVote = async (suggestion: Suggestion) => {
        let totalVotes = suggestion.votes;

        const hasVoted = suggestion.voted.find((v) => v.uid === user.uid);
        const otherVotes = suggestion.voted.filter((v) => v.uid !== user.uid);

        if (!hasVoted) {
            totalVotes --;
            otherVotes.push({ uid: user.uid, type: Vote.Down});
        }
        else if (hasVoted.type === Vote.Up) {
            totalVotes -= 2;
            otherVotes.push({ uid: user.uid, type: Vote.Down});
        } else {
            totalVotes ++;
        }

        
        await updateDoc(doc(collection(db, 'Suggestions'), suggestion.id), {
            votes: totalVotes,
            voted: otherVotes,
        });
    };

    const isButtonActive = (suggestion: Suggestion, type: Vote) => {
        const didClickButton = suggestion.voted.find((v) => v.uid === user.uid && v.type === type);

        return !!didClickButton;
    }

    return (
        <Container>
            <Card>
                <span style={{ color: 'black' }}>Adicionar sugestão:</span>
                <div style={{ display: "flex", gap: 16, marginTop: 12, justifyContent: 'center' }}>
                    <Input
                        value={newSuggestion}
                        onChange={(e) => setNewSuggestion(e.target.value)}
                    />
                    <Button onClick={addSuggestion}>
                        <span>Adicionar</span>
                    </Button>
                </div>
            </Card>

            <Tabs onChangeTab={setCurrentTab}/>

            <Card style={{ height: '44vh', overflow: 'scroll' }}>
                {suggestions.filter((s) => s.type === currentTab).map((s) => (
                    <Row>
                        <span style={{ color: 'black', textAlign: 'left', textTransform: 'capitalize' }}>{s.name}</span>
                        <Votes>
                            <IconButton onClick={() => downVote(s)} $isActive={isButtonActive(s, Vote.Down)}>
                                <img src={poop} style={{ height: 24 }}/>
                            </IconButton>
                            <span style={{ color: 'black' }}>{s.votes}</span>
                            <IconButton onClick={() => upVote(s)} $isActive={isButtonActive(s, Vote.Up)}>
                                <img src={heart} style={{ height: 24, backgroundColor: 'transparent' }}/>
                            </IconButton>
                        </Votes>
                    </Row>
                ))}
            </Card>

            <Logout onClick={handleLogout}>
                <span>Sair</span>
            </Logout>
        </Container>
    )
};

export default Suggestions;

const Container = styled.div`
    width: 100%;
    padding-right: 300px;
    padding-left: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
`

const Card = styled.div`
    width: 100%;
    padding: 16px;
    background: linear-gradient( rgba(255, 204, 123, 1) 0%, rgba(234, 168, 102, 1) 50%);
    border: 3px solid #b14c00;
    border-radius: 10px;
`

const Input = styled.input`
    background-color: white;
    color: black;
    max-width: 60%;
    
    &:focus {
        outline: none;
    }
`

const Button = styled.button`
    background-color: #dc7a05;
    border: 2px solid #733f04;
    cursor: pointer;

    & span {
        color: black;
    }
`

const Row = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
`

const Votes = styled.div`
    display: flex;
    gap: 8px;
`

const IconButton = styled.button<{ $isActive: boolean }>`
    border: none;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: ${({$isActive}) => $isActive ? '#b14c00' : 'transparent'};
    border: 2px solid black;
    border-radius: 8px;
`

const Logout = styled.button`
    background: linear-gradient( rgba(255, 204, 123, 1) 0%, rgba(234, 168, 102, 1) 50%);
    border: 3px solid #b14c00;
    border-radius: 10px;
    width: 150px;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;

    & span {
        color: black;
    }
`
