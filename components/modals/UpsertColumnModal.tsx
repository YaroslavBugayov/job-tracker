import Modal from '@components/ui/Modal';
import UpsertColumnForm from '@components/forms/UpsertColumnForm';
import { Column } from '@prisma/client';

interface UpsertColumnModalProps {
    readonly isOpen: boolean;
    readonly onClose: () => void;
    readonly boardId: number;
    readonly column?: Column;
}

export default function UpsertColumnModal({ isOpen, onClose, boardId, column }: UpsertColumnModalProps) {
    return (
        <Modal title={`${column ? 'Update' : 'Create'} Column`} isOpen={isOpen} onClose={onClose}>
            <UpsertColumnForm boardId={boardId} onClose={onClose} column={column} />
        </Modal>
    )
};
