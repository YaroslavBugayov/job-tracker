import { Card } from '@prisma/client';
import Modal from '@components/ui/Modal';
import UpsertCardForm from '@components/forms/UpsertCardForm';

interface UpsertCardModalProps {
    readonly isOpen: boolean;
    readonly onClose: () => void;
    readonly columnId: number;
    readonly card?: Card;
}

export default function UpsertCardModal({ isOpen, onClose, columnId, card }: UpsertCardModalProps) {
    return (
        <Modal title={`${card ? 'Update' : 'Create'} Card`} isOpen={isOpen} onClose={onClose}>
            <UpsertCardForm onClose={onClose} columnId={columnId} card={card} />
        </Modal>
    )
};
