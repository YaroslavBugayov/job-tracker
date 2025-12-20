export type UpsertBoardActionState = {
    form?: {
        name: string,
        description: string;
    },
    errors?: string[];
    properties?: {
        name?: {
            errors: string[];
        };
        description?: {
            errors: string[];
        };
    };
    success?: boolean;
};
