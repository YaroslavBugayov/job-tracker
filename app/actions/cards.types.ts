export type UpsertCardActionState = {
    form?: {
        title: string,
        description: string,
        link: string,
    };
    errors?: string[];
    properties?: {
        title?: {
            errors: string[];
        };
        description?: {
            errors: string[];
        };
        link?: {
            errors: string[];
        };
    };
    success?: boolean;
}
