import Modal from '@components/ui/Modal';
import CreateColumnForm from '@components/forms/CreateColumnForm';

interface CreateColumnModalProps {
    readonly isOpen: boolean;
    readonly onClose: () => void;
    readonly boardId: number;
}

export default function CreateColumnModal({ isOpen, onClose, boardId }: CreateColumnModalProps) {
    return (
        <Modal title="Create Column" isOpen={isOpen} onClose={onClose}>
            <CreateColumnForm boardId={boardId} onClose={onClose} />
        </Modal>
    )
};
