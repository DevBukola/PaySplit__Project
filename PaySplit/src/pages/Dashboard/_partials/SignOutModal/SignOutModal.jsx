import GlobalButton from "../../../../components/Button/Button";
import Modal from "../../../../components/Modal/Modal";
import "./SignOutModal.css";

export default function SignOutModal({ onCancel, onSignOut }) {
  return (
    <Modal
      title="Sign out of Paysplit?"
      subtitle="If you sign out you will need to sign in again to access your account."
    >
      <div className="signOut__buttons">
        <GlobalButton type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </GlobalButton>
        <GlobalButton type="button" onClick={onSignOut}>
          Sign out
        </GlobalButton>
      </div>
    </Modal>
  );
}
