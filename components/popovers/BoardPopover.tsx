'use client';

import { ReactNode } from 'react';
import { Board, User } from '@prisma/client';
import { useModals } from '@lib/hooks/use-modals';
import UpsertBoardModal from '@components/modals/UpsertBoardModal';
import { usePopover } from '@lib/hooks/use-popover';
import DeleteBoardModal from '@components/modals/DeleteBoardModal';
import UpsertColumnModal from '@components/modals/UpsertColumnModal';
import { ChevronDown } from 'lucide-react';

interface BoardPopoverProps {
    readonly children: ReactNode;
    readonly description?: string | null;
    readonly user: User;
    readonly board: Board;
}

export default function BoardPopover ({ children, description, user, board }: BoardPopoverProps) {

    const {
        isOpen: isOpenModal,
        open: openModal,
        close: closeModal
    } = useModals<'createColumn' | 'editBoardInfo' | 'deleteBoard'>();

    const { isOpen, setIsOpen, popoverRef } = usePopover();

    const handleCreateColumn = () => {
        openModal('createColumn');
        setIsOpen(false);
    };

    const handleEditBoardInfo = () => {
        openModal('editBoardInfo');
        setIsOpen(false);
    };

    const handleDeleteBoard = () => {
        openModal('deleteBoard');
        setIsOpen(false);
    };

    const buttons = [
        {
            label: 'Create column',
            onClick: handleCreateColumn,
        },
        {
            label: 'Edit board info',
            onClick: handleEditBoardInfo,
        },
        {
            label: 'Delete board',
            onClick: handleDeleteBoard,
            className: 'text-red-600 hover:bg-red-50',
        },
    ];

    return (
        <div className="relative h-12 p-2" ref={popoverRef}>
            <button
                onClick={() => setIsOpen(prev => !prev)}
                className="flex items-center justify-center gap-1 hover:text-text-secondary hover:cursor-pointer transition-colors"
            >
                {children}
                <ChevronDown />
            </button>

            {isOpen && (
                <div className="absolute right-1/2 translate-x-1/2 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50 overflow-hidden">
                    {
                        description &&
                        <div className="px-4 py-3 border-b bg-gray-50">
                            <p className="text-xs text-gray-600 truncate">{description}</p>
                        </div>
                    }

                    {
                        buttons.map((button, index) => (
                            <button
                                className={`w-full px-4 py-3 text-left text-sm text-text-dark hover:bg-gray-100 transition-colors font-medium hover:cursor-pointer ${button.className}`}
                                onClick={button.onClick}
                                key={`popover-button-${index}`}
                            >
                                {button.label}
                            </button>
                        ))
                    }
                </div>
            )}

            <UpsertColumnModal isOpen={isOpenModal('createColumn')} onClose={closeModal} boardId={board.id} />
            <UpsertBoardModal isOpen={isOpenModal('editBoardInfo')} user={user} onClose={closeModal} board={board} />
            <DeleteBoardModal isOpen={isOpenModal('deleteBoard')} boardId={board.id} onClose={closeModal} />
        </div>
    );
}
