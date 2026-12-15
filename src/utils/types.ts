export type User = {
    uid: string;
    name: string;
    email: string;
}

export type Suggestion = {
    id: string;
    name: string;
    type: Tab;
    votes: number;
    voted: Array<{
        uid: string;
        type: Vote;
    }>
}

export enum Vote {
    Up = 'up',
    Down = 'down'
};

export type Tab = 0 | 1 | 2 | 3
