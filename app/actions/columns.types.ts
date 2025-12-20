export type UpsertColumnActionState = {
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
