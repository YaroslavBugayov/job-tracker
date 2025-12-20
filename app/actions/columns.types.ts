export type CreateColumnActionState = {
    form?: {
        name: string,
    };
    errors?: string[];
    properties?: {
        name?: {
            errors: string[];
        };
    };
    success?: boolean;
}
