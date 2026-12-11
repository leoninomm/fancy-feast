export type User = {
    uid: string;
    name: string;
    email: string;
}

export type Suggestion = {
    id: string;
    name: string;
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
