import Modal from '@components/ui/Modal';
import DeleteColumnForm from '@components/forms/DeleteColumnForm';

interface DeleteColumnModalProps {
    readonly columnId: number;
    readonly isOpen: boolean;
    readonly onClose: () => void;
}

export default function DeleteColumnModal({ columnId, isOpen, onClose }: DeleteColumnModalProps) {
    return (
        <Modal title="Delete column" isOpen={isOpen} onClose={onClose}>
            <div className="flex flex-col gap-2">
                <p className="text-center">Are you sure you want to delete this column and all its cards?</p>
                <DeleteColumnForm columnId={columnId} />
            </div>
        </Modal>
    );
};