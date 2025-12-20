import Modal from '@components/ui/Modal';
import { Board, User } from '@prisma/client';
import UpsertBoardForm from '@components/forms/UpsertBoardForm';

interface UpsertBoardModalProps {
    readonly isOpen: boolean;
    readonly user: User;
    readonly board?: Board;
    readonly onClose: () => void;
}

export default function UpsertBoardModal({ isOpen, user, board, onClose }: UpsertBoardModalProps) {

    return (
        <Modal title={`${board ? 'Update' : 'Create'} Board`} isOpen={isOpen} onClose={onClose}>
            <UpsertBoardForm user={user} board={board} onClose={onClose} />
        </Modal>
    );
};
