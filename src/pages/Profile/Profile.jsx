import MobileFrame from '../../components/MobileFrame/MobileFrame';
import profileImage from '../../assets/profile.jpg';
import './Profile.css';

function Profile({ user }) {
  const name = user?.name || 'Marry Doe';
  const email = user?.email || 'Marry@Gmail.com';

  return (
    <MobileFrame>
      <div className="profile">
        <header className="profile__header">Account Settings</header>
        <div className="profile__content">
          <div className="profile__user">
            <div className="profile__avatar-wrapper">
              <img
                className="profile__avatar"
                src={profileImage}
                alt={`${name} profile`}
              />
              <button type="button" className="profile__camera-btn" aria-label="Edit photo">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z" />
                  <path d="M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
                </svg>
              </button>
            </div>
            <div className="profile__info">
              <h2 className="profile__name">{name}</h2>
              <p className="profile__email">{email}</p>
              <p className="profile__bio">
                Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
                Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
                Erat, Sed Diam
              </p>
            </div>
          </div>
          <div className="profile__footer" />
        </div>
      </div>
    </MobileFrame>
  );
}

export default Profile;
