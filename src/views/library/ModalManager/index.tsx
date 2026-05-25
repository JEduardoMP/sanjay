import { FC } from 'react';
import { Asset, ModalState, NewRequestForm } from '../../../types';
import AssetBaseModal from '../../../components/modals/AssetBaseModal';
import KpiModal from '../../../components/modals/KpiModal';
import DataVizModal from '../../../components/modals/DataVizModal';
import LayoutModal from '../../../components/modals/LayoutModal';
import StoryboardModal from '../../../components/modals/StoryboardModal';
import RequestAccessModal from '../../../components/modals/RequestAccessModal';
import NewRequestModal from '../../../components/modals/NewRequestModal';

interface ModalManagerProps {
  modalState: ModalState;
  requestForm: { reason: string; email: string };
  newRequestForm: NewRequestForm;
  onClose: () => void;
  onBack: (asset: Asset) => void;
  onFavorite: (id: string) => void;
  onCopyLink: (asset: Asset) => void;
  onOpenKpi: (asset: Asset) => void;
  onOpenDataViz: (asset: Asset) => void;
  onOpenLayout: (asset: Asset) => void;
  onOpenStoryboard: (asset: Asset) => void;
  onRequestAccess: (asset: Asset) => void;
  onRequestFormChange: (form: { reason: string; email: string }) => void;
  onSubmitRequest: () => void;
  onNewRequestFormChange: (form: NewRequestForm) => void;
  onSubmitNewRequest: () => void;
}

const ModalManager: FC<ModalManagerProps> = ({
  modalState,
  requestForm,
  newRequestForm,
  onClose,
  onBack,
  onFavorite,
  onCopyLink,
  onOpenKpi,
  onOpenDataViz,
  onOpenLayout,
  onOpenStoryboard,
  onRequestAccess,
  onRequestFormChange,
  onSubmitRequest,
  onNewRequestFormChange,
  onSubmitNewRequest,
}) => {
  if (modalState.type === 'asset-base' && modalState.asset) {
    return (
      <AssetBaseModal
        asset={modalState.asset}
        onClose={onClose}
        onFavorite={onFavorite}
        onCopyLink={onCopyLink}
        onOpenKpi={onOpenKpi}
        onOpenDataViz={onOpenDataViz}
        onOpenLayout={onOpenLayout}
        onOpenStoryboard={onOpenStoryboard}
        onRequestAccess={onRequestAccess}
      />
    );
  }
  if (modalState.type === 'kpi' && modalState.asset) {
    return (
      <KpiModal
        asset={modalState.asset}
        onClose={onClose}
        onBack={onBack}
        onFavorite={onFavorite}
      />
    );
  }
  if (modalState.type === 'dataviz' && modalState.asset) {
    return (
      <DataVizModal
        asset={modalState.asset}
        onClose={onClose}
        onBack={onBack}
      />
    );
  }
  if (modalState.type === 'layout' && modalState.asset) {
    return (
      <LayoutModal
        asset={modalState.asset}
        onClose={onClose}
        onBack={onBack}
      />
    );
  }
  if (modalState.type === 'storyboard' && modalState.asset) {
    return (
      <StoryboardModal
        asset={modalState.asset}
        onClose={onClose}
        onBack={onBack}
        onRequestAccess={onRequestAccess}
      />
    );
  }
  if (modalState.type === 'request-access' && modalState.asset) {
    return (
      <RequestAccessModal
        asset={modalState.asset}
        onClose={onClose}
        onBack={onBack}
        form={requestForm}
        onChange={onRequestFormChange}
        onSubmit={onSubmitRequest}
      />
    );
  }
  if (modalState.type === 'new-request') {
    return (
      <NewRequestModal
        onClose={onClose}
        form={newRequestForm}
        onChange={onNewRequestFormChange}
        onSubmit={onSubmitNewRequest}
      />
    );
  }
  return null;
};

export default ModalManager;
