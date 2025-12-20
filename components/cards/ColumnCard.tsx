import { Card } from '@prisma/client';
import { getGradientColor } from '@lib/utils/color';

interface ColumnCardProps {
    readonly card: Card;
    readonly columnsCount: number;
    readonly columnOrder: number;
}

export default function ColumnCard({ card, columnsCount, columnOrder }: ColumnCardProps) {

    const { backgroundColor, isDarkText } = getGradientColor(columnsCount, columnOrder) || '';

    return (
        <div
            style={{ backgroundColor: backgroundColor || '' }}
            className={`p-2 rounded-lg hover:cursor-grab active:cursor-grabbing ${isDarkText ? 'text-text-dark' : 'text-text-primary'}`}
        >
            <p>{card.title}</p>
            <p className="text-text-secondary text-sm">
                {card.description}
            </p>
            {
                card.link &&
                <a
                    href={card.link} target="_blank"
                    className="text-text-secondary hover:text-text-primary hover:underline transition-colors"
                >
                    {card.link}
                </a>
            }
        </div>
    )
}
