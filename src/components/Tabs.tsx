import { useState } from "react";
import styled from "styled-components";

import type { Tab } from "../utils/types";

type Props = {
    onChangeTab: (tab: Tab) => void
}

const TabsMap: Map<Tab, string> = new Map([
    [0, 'Entradas'],
    [1, 'Principais'],
    [2, 'Guarnições'],
    [3, 'Sobremesas'],
]);

const Tabs = ({ onChangeTab }: Props) => {
    const [selectedTab, setSelectedTab] = useState<Tab>(0);

    const handleTabChange = (tab: Tab) => {
        setSelectedTab(tab);
        onChangeTab(tab);
    }

    return (
        <Container>
            {[...TabsMap.keys()].map((tab) => (
                <TabButton key={tab} onClick={() => handleTabChange(tab)} $isActive={selectedTab === tab}>
                    <span>{TabsMap.get(tab)}</span>
                </TabButton>
            ))}
        </Container>
    )
};

export default Tabs;

const Container = styled.div`
    display: flex;
    justify-content: space-between;
    width: 100%;

    @media(max-width: 480px){
        background: linear-gradient( rgba(255, 204, 123, 1) 0%, rgba(234, 168, 102, 1) 50%);
        border: 3px solid #b14c00;
        border-radius: 10px;
        // padding: 0 16px;
        height: 50px;
        align-items: center;
    }
`;

const TabButton = styled.button<{ $isActive: boolean }>`
    background: ${({$isActive}) => $isActive ? 'none' : 'linear-gradient( rgba(255, 204, 123, 1) 0%, rgba(234, 168, 102, 1) 50%)'};
    background-color: ${({$isActive}) => $isActive ? '#b14c00' : 'transparent'};
    border: 3px solid ${({$isActive}) => $isActive ? 'black' : '#b14c00'};
    border-radius: 10px;
    width: 150px;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;

    @media(max-width: 480px){
        background: none;
        background-color: transparent;
        border: none;
        border-bottom: ${({$isActive}) => $isActive ? '2px solid #b14c00' : 'none'};
        border-radius: 0;
        height: 25px;
    }

    & span {
        color: black;

        @media(max-width: 480px){
            font-size: 12px;
        }
    }
`
