import Modal from '@components/ui/Modal';
import DeleteBoardForm from '@components/forms/DeleteBoardForm';

interface DeleteBoardModalProps {
    readonly boardId: number;
    readonly isOpen: boolean;
    readonly onClose: () => void;
}

export default function DeleteBoardModal({ boardId, isOpen, onClose }: DeleteBoardModalProps) {
    return (
        <Modal title="Delete board" isOpen={isOpen} onClose={onClose}>
            <div className="flex flex-col gap-2">
                <p className="text-center">Are you sure you want to delete this board?</p>
                <DeleteBoardForm boardId={boardId} />
            </div>
        </Modal>
    );
};
