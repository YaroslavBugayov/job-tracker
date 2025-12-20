import { Column } from '@prisma/client';

interface ColumnCardProps {
    readonly column: Column;
}

export default function ColumnCard({ column }: ColumnCardProps) {
    return (
        <div className="w-80 p-2 flex flex-col gap-2">
            <h3 className="border-b-text-secondary border-b pb-2">{column.name}</h3>
            <div>

            </div>
        </div>
    )
}
